"""Read-only survey of IMAGEWTY (64-bit item fields) and MINFS v1. No extraction."""
import argparse
import hashlib
import json
import lzma
import struct
import sys
from pathlib import Path


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def disjoint(spans, what):
    last = 0
    for start, stop in sorted(spans):
        require(start >= last, "overlapping " + what)
        last = stop


MAGIC = b"MINFS\0\0\1"
SECTION_LIMIT = 16 * 1024 * 1024
SCAN_LIMIT = 64 * 1024 * 1024
MATCH_LIMIT = 64


def decode_section(stored, size, codec):
    if codec in (0, 1):
        require(len(stored) == size, "raw section length mismatch")
        return bytes(stored)
    require(codec == 2 and len(stored) > 5, "unsupported codec or short LZMA section")
    # MINFS stores the five LZMA properties without the eight-byte size.
    # SDK streams can omit the end marker. Standard streams may include it.
    for length in (struct.pack("<Q", size), b"\xff" * 8):
        decoder = lzma.LZMADecompressor(format=lzma.FORMAT_ALONE, memlimit=12*1024*1024)
        try:
            decoder.decompress(bytes(stored[:5]) + length)
            result = decoder.decompress(stored[5:], max_length=size+1)
        except lzma.LZMAError:
            continue
        if len(result) == size and decoder.eof and not decoder.unused_data:
            return result
    raise ValueError("invalid LZMA section, size mismatch or decoder memory limit")


def decode_sections(report, blob, labels):
    require(len(labels) <= 8, "at most eight search labels")
    searches = []
    for text in labels:
        require(text.isprintable() and 1 <= len(text.encode()) <= 128,
                "expected a printable label of 1 to 128 UTF-8 bytes")
        searches.append(dict(text=text, match_count=0, matches=[], truncated=False))
    scan = dict(scope="nonempty MINFS module sections only", decoded_sections=0,
                empty_sections=0, decoded_bytes=0, search="exact non-overlapping UTF-8",
                searches=searches)
    image = memoryview(blob)
    budget = SCAN_LIMIT
    for item in report.get("items", [report]):
        for file in item.get("filesystem", {}).get("files", []):
            for index, section in enumerate(file.get("sections", [])):
                length, size = section["length"], section["decoded_size"]
                if length == size == 0:
                    scan["empty_sections"] += 1
                    continue
                budget -= max(length, size)
                require(0 < length <= SECTION_LIMIT and 0 < size <= SECTION_LIMIT
                        and budget >= 0 and scan["decoded_sections"] < 4096,
                        "section size or scan budget exceeded")
                start = file["image_offset"] + section["stored_offset"]
                data = decode_section(image[start:start+length], size, section["codec"])
                section.update(decoded_sha256=digest(data), decoded_length=len(data))
                scan["decoded_sections"] += 1
                scan["decoded_bytes"] += len(data)
                for search in searches:
                    needle = search["text"].encode()
                    search["match_count"] += data.count(needle)
                    pos = 0
                    while len(search["matches"]) < MATCH_LIMIT:
                        pos = data.find(needle, pos)
                        if pos < 0:
                            break
                        search["matches"].append(dict(item_index=item.get("index"),
                            path=file["path"], section_index=index, decoded_offset=pos))
                        pos += len(needle)
                    search["truncated"] = search["match_count"] > MATCH_LIMIT
    report["section_scan"] = scan


def minfs(fs, base):
    require(len(fs) >= 32 and fs[:8] == MAGIC, "unsupported MINFS")
    root, size, count, dirs, used, capacity = struct.unpack_from("<6I", fs, 8)
    data = (root + dirs + 511) & ~511
    require(32 <= root and capacity == len(fs) and data + used <= capacity,
            "invalid MINFS geometry")
    require(0 < count <= dirs // 20 and size > 0, "invalid record count")
    pending = [(root, size, "")]
    records, files, spans, names = [], [], [], set()
    while pending:
        pos, length, parent = pending.pop()
        end = pos + length
        require(root <= pos <= end <= root + dirs, "directory outside table")
        while pos < end:
            require(pos + 20 <= end and len(records) < count, "bad directory traversal")
            off, n, original, step, flags, chars, extra = struct.unpack_from("<3I4H", fs, pos)
            require(step == 20 + ((chars + 3) & ~3) + extra and pos + step <= end,
                    "invalid record length")
            name = bytes(fs[pos+20:pos+20+chars]).decode("ascii")
            require(name.isprintable() and name not in ("", ".", "..") and
                    not set(name).intersection("/\\:"), "unsupported filename")
            path = parent + name
            require(path not in names and len(path) <= 4096, "duplicate or long path")
            names.add(path)
            records.append((pos, pos + step))
            if flags == 1:
                pending.append((off, n, path + "/"))
            else:
                require(data <= off <= off+n <= data+used, "bad payload range")
                if n:
                    spans.append((off, off+n))
                row = dict(path=path, image_offset=base+off, fs_offset=off,
                           stored_size=n, declared_size=original, flags=flags,
                           sha256=digest(fs[off:off+n]))
                if flags == 6:
                    require(extra and extra % 32 == 0, "unsupported module record")
                    row["sections"] = []
                    for part in range(pos+step-extra, pos+step, 32):
                        start, length, decoded, mem, va, kind, perm, codec = struct.unpack_from(
                            "<8I", fs, part)
                        require(start+length <= n, "section outside module")
                        row["sections"].append(dict(stored_offset=start, length=length,
                            decoded_size=decoded, memory_size=mem, address=hex(va),
                            kind=kind, flags=perm, codec=codec))
                files.append(row)
            pos += step
    require(len(records) == count, "record count mismatch")
    disjoint(records, "records")
    disjoint(spans, "payloads")
    return dict(file_count=len(files), module_count=sum("sections" in f for f in files),
                payload_tail_bytes=capacity-data-used,
                directory_gap_bytes=data-(root+dirs), files=files)


def survey(blob):
    image = memoryview(blob)
    total = len(image)
    report = dict(sha256=digest(image), bytes=total)
    if image[:8] == MAGIC:
        return dict(report, format="MINFS-v1", filesystem=minfs(image, 0))
    require(total >= 68 and image[:8] == b"IMAGEWTY" and
            struct.unpack_from("<Q", image, 24)[0] == total, "unknown or incomplete image")
    stride, count, first = struct.unpack_from("<3I", image, 56)
    table_end = first + stride*count
    require(stride == 1024 and 0 < count <= 4096 and 68 <= first and table_end <= total,
            "unsupported IMAGEWTY table")
    items = []
    for index in range(count):
        at = first + index*stride
        name = bytes(image[at+36:at+292]).split(b"\0", 1)[0].decode("ascii")
        padded, n, start = struct.unpack_from("<3Q", image, at+292)
        require(name and name.isprintable() and table_end <= start and
                n <= padded <= total-start, "bad item or unsupported format")
        body = image[start:start+n]
        item = dict(index=index, name=name, image_offset=start, size=n, sha256=digest(body))
        if body[:8] == MAGIC:
            item["filesystem"] = minfs(body, start)
        items.append(item)
    disjoint([(x["image_offset"], x["image_offset"]+x["size"]) for x in items if x["size"]],
             "container items")
    return dict(report, format="IMAGEWTY", items=items)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    parser.add_argument("--decode-sections", action="store_true",
                        help="report lengths and hashes of nonempty module sections")
    parser.add_argument("--find", metavar="TEXT", action="append", default=[],
                        help="find an exact UTF-8 label in decoded sections (repeatable)")
    args = parser.parse_args()
    if args.find and not args.decode_sections:
        parser.error("--find requires --decode-sections")
    try:
        require(args.file.is_file() and args.file.stat().st_size <= 256*1024*1024,
                "expected a regular file up to 256 MiB")
        blob = args.file.read_bytes()
        report = survey(blob)
        if args.decode_sections:
            decode_sections(report, blob, args.find)
        print(json.dumps(report, indent=2))
    except (OSError, ValueError, struct.error) as exc:
        print(f"Inventory unavailable: {exc}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())

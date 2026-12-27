"""Read-only legacy uImage survey and in-memory structural round trip."""
import argparse
import hashlib
import json
import struct
from pathlib import Path
import zlib

HEADER = struct.Struct(">7I4B32s")
MAGIC = bytes.fromhex("27051956")


def sha(data):
    return hashlib.sha256(data).hexdigest()


def survey(raw):
    """Re-serialize recognized headers. Everything else is explicitly preserved."""
    candidates, covered, start, cursor = [], 0, 0, 0
    rebuilt = hashlib.sha256()
    equal = True
    while True:
        at = raw.find(MAGIC, start)
        if at < 0:
            break
        if len(candidates) >= 4096:
            raise ValueError("too many candidate headers")
        start = at + 1
        result = dict(offset=at)
        candidates.append(result)
        end = at + HEADER.size
        if end > len(raw):
            result["status"] = "truncated header"
            continue
        fields = HEADER.unpack_from(raw, at)
        _, header_crc, _, size, _, _, payload_crc, _, arch, kind, compression, name = fields
        result.update(name=name.partition(b"\0")[0].decode("ascii", errors="replace"),
                      declared_length=size, arch=arch, kind=kind, compression=compression)
        zeroed = raw[at:at+4] + bytes(4) + raw[at+8:end]
        if zlib.crc32(zeroed) != header_crc:
            result["status"] = "unconfirmed header"
            continue
        if end+size > len(raw):
            result["status"] = "truncated body"
            continue
        if at < cursor:
            result["status"] = "nested or overlapping candidate"
            continue
        payload = memoryview(raw)[end:end+size]
        if zlib.crc32(payload) != payload_crc:
            result["status"] = "unconfirmed payload"
            continue
        result.update(status="verified legacy header and body CRC", payload_offset=end,
                      payload_sha256=sha(payload))
        # Re-encode the parsed fields, preserving every byte in the 32-byte name.
        encoded = HEADER.pack(*fields)
        equal = equal and encoded == raw[at:end]
        rebuilt.update(memoryview(raw)[cursor:at])
        rebuilt.update(encoded)
        rebuilt.update(payload)
        covered += HEADER.size+size
        cursor = end+size
    rebuilt.update(memoryview(raw)[cursor:])
    original = sha(raw)
    return dict(sha256=original, length=len(raw), candidates=candidates,
                verified_span_bytes=covered, opaque_bytes=len(raw)-covered,
                header_roundtrip_equal=bool(covered and equal and rebuilt.hexdigest() == original),
                scope="Legacy headers re-encoded in memory. Bodies and gaps preserved. No inner rebuild.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("image", type=Path)
    args = parser.parse_args()
    try:
        if not args.image.is_file() or args.image.stat().st_size > 256*1024**2:
            raise ValueError("expected a regular file up to 256 MiB")
        report = survey(args.image.read_bytes())
        print(json.dumps(report, indent=2))
        raise SystemExit(0 if report["header_roundtrip_equal"] else 1)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))

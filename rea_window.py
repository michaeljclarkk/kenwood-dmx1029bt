"""Review a REA file-strings window locally, without printing paths or string contents."""

import argparse
import json
from pathlib import Path


def number(value):
    return int(value, 0)


def find(records, needle, start, length, prefix):
    """List matches, preserving the distinction between file and loaded offsets."""
    end = start + length
    for record in records:
        if record.get("operation") != "inspect_file_strings":
            continue
        result = record.get("normalized_result") or {}
        for item in result.get("strings", ()):
            offset = item["offset"]
            if start <= offset < end and needle in item["value"]:
                relative = offset - prefix if offset >= prefix else None
                yield offset, relative, item["byte_length"]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path, help="local JSON bundle with REA format 2 records")
    parser.add_argument("needle", help="case-sensitive substring")
    parser.add_argument("start", type=number, help="window start, e.g. 0x1000")
    parser.add_argument("length", type=number)
    parser.add_argument("--prefix", type=number, default=0,
                        help="subtract only for a known linear mapping in a single file")
    args = parser.parse_args()
    if min(args.start, args.prefix) < 0 or args.length < 1 or not args.needle:
        parser.error("use a nonempty needle, nonnegative offsets and a positive length")
    try:
        data = json.loads(args.report.read_text(encoding="utf-8-sig"))
        if data.get("evidence_format") != 2:
            parser.error("expected a REA format 2 report")
        rows = list(find(data["records"], args.needle, args.start, args.length, args.prefix))
    except (OSError, ValueError, TypeError, KeyError, AttributeError):
        parser.error("cannot read report or unsupported file-strings schema")
    for offset, relative, size in rows:
        position = f"0x{relative:X}" if relative is not None else "before prefix"
        print(f"file 0x{offset:X}   minus prefix {position}   run length {size}")
    print(f"{len(rows)} match(es) in the selected records")


if __name__ == "__main__":
    main()

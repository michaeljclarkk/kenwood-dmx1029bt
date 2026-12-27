"""Read-only verification of exact rebuilds and planned fixed-size changes."""

import argparse
import hashlib
import json
from pathlib import Path
import re
import sys


def require(ok, message):
    if not ok:
        raise ValueError(message)


def unique_object(pairs):
    result = {}
    for name, value in pairs:
        require(name not in result, f"duplicate JSON key {name!r}")
        result[name] = value
    return result


def valid_hash(value):
    return isinstance(value, str) and re.fullmatch("[0-9a-fA-F]{64}", value)


def named_rows(rows, fields):
    require(isinstance(rows, list), "expected an array of named entries")
    names = set()
    for row in rows:
        require(isinstance(row, dict) and set(row) == fields,
                f"each entry requires exactly {sorted(fields)}")
        name = row["name"]
        require(isinstance(name, str) and name.strip() and name not in names,
                f"invalid or duplicate name {name!r}")
        names.add(name)
        yield row


def validate_plan(plan, size):
    require(isinstance(plan, dict) and
            set(plan) - {"budgets"} == {"stock_sha256", "regions"},
            "expected stock_sha256, regions and optional budgets")
    require(valid_hash(plan["stock_sha256"]), "invalid stock_sha256")
    budgets = {}
    for row in named_rows(plan.get("budgets", []), {"name", "need", "free"}):
        need, free = row["need"], row["free"]
        require(type(need) is int and type(free) is int and 0 <= need <= free,
                f"{row['name']} budget invalid or exceeded (need {need}, free {free})")
        budgets[row["name"]] = free - need
    regions = []
    for row in named_rows(plan["regions"], {"name", "offset", "length", "sha256"}):
        start, length = row["offset"], row["length"]
        require(type(start) is int and type(length) is int and
                start >= 0 and length > 0 and start + length <= size,
                f"invalid bounds for {row['name']}")
        require(valid_hash(row["sha256"]), f"invalid sha256 for {row['name']}")
        regions.append(row)
    require(regions, "empty change plan")
    regions.sort(key=lambda row: row["offset"])
    for previous, current in zip(regions, regions[1:]):
        require(previous["offset"] + previous["length"] <= current["offset"],
                f"overlap at {current['name']}")
    return regions, budgets


def verify(stock, rebuilt, plan_path=None):
    require(stock.is_file() and rebuilt.is_file(), "expected two regular files")
    require(not stock.samefile(rebuilt), "comparison requires a separate rebuilt file")
    size = stock.stat().st_size
    require(size > 0 and size == rebuilt.stat().st_size, "empty or unequal image lengths")
    regions, budgets, plan_hash = [], {}, None
    if plan_path is not None:
        raw = plan_path.read_bytes()
        plan_hash = hashlib.sha256(raw).hexdigest()
        plan = json.loads(raw.decode("utf-8-sig"), object_pairs_hook=unique_object)
        regions, budgets = validate_plan(plan, size)

    baseline, candidate = hashlib.sha256(), hashlib.sha256()
    changes = {}
    position = 0

    def compare_until(end, region=None):
        nonlocal position
        digest = hashlib.sha256()
        changed = 0
        while position < end:
            count = min(1024 * 1024, end - position)
            before, after = left.read(count), right.read(count)
            require(len(before) == len(after) == count, "unexpected end of image")
            baseline.update(before)
            candidate.update(after)
            if region:
                digest.update(after)
            if before != after:
                if region is None:
                    first = next(i for i in range(count) if before[i] != after[i])
                    raise ValueError(f"unplanned change at byte {position + first}")
                changed += sum(a != b for a, b in zip(before, after))
            position += count
        if region:
            name = region["name"]
            require(digest.hexdigest() == region["sha256"].lower(),
                    f"unexpected content in {name}")
            changes[name] = changed

    with stock.open("rb") as left, rebuilt.open("rb") as right:
        for region in regions:
            compare_until(region["offset"])
            compare_until(region["offset"] + region["length"], region)
        compare_until(size)
        require(not left.read(1) and not right.read(1), "image grew during verification")
    if regions:
        require(baseline.hexdigest() == plan["stock_sha256"].lower(), "wrong stock image")
        require(any(changes.values()), "planned edit produced no changes")
    return {"ok": True, "mode": "planned" if regions else "identical",
            "size": size, "stock_sha256": baseline.hexdigest(),
            "rebuilt_sha256": candidate.hexdigest(), "plan_sha256": plan_hash,
            "changed_bytes": sum(changes.values()), "changes_by_region": changes,
            "remaining_budgets": budgets}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stock", type=Path)
    parser.add_argument("rebuilt", type=Path)
    parser.add_argument("--plan", type=Path, help="expected edit JSON. Omit for exact equality")
    args = parser.parse_args()
    try:
        report = verify(args.stock, args.rebuilt, args.plan)
    except (OSError, ValueError, RecursionError) as error:
        print(json.dumps({"ok": False, "error": str(error)}))
        return 1
    print(json.dumps(report, sort_keys=True))
    return 0


if __name__ == "__main__":
    sys.exit(main())

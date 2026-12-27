"""Compare two offline firmware replay reports against a frozen case."""

import argparse
import hashlib
import json
import re
from pathlib import Path


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique_object(pairs):
    result = dict(pairs)
    require(len(result) == len(pairs), "duplicate JSON key")
    return result


def canonical(value):
    # Preserve distinctions such as JSON true vs 1 even inside nested events.
    return json.dumps(value, sort_keys=True, allow_nan=False)


def read_json(raw, fields):
    data = json.loads(raw.decode("utf-8-sig"), object_pairs_hook=unique_object)
    require(isinstance(data, dict) and set(data) == set(fields.split()),
            f"expected JSON object with exactly these fields: {fields}")
    canonical(data)  # Refuse non-finite numbers, including overflowed floats.
    require(isinstance(data["stimulus"], list) and data["stimulus"], "empty or invalid stimulus")
    return data


def text(value):
    return isinstance(value, str) and bool(value.strip())


def digest(value):
    require(text(value) and re.fullmatch(r"[a-fA-F0-9]{64}", value), "invalid SHA-256")
    return value.lower()


def read_case(raw):
    case = read_json(raw, "name source stimulus before after invariants")
    require(text(case["name"]), "missing case name")
    require(case["source"] in ("synthetic", "recorded", "mixed"), "invalid source")
    for field in ("before", "after", "invariants"):
        values = case[field]
        require(isinstance(values, dict) and values and all(map(text, values)),
                f"{field} must be a nonempty observation map")
    before, after = case["before"], case["after"]
    require(before.keys() == after.keys(), "different before and after observation keys")
    require(not before.keys() & case["invariants"].keys(), "overlapping observation keys")
    for key in before:
        require(canonical(before[key]) != canonical(after[key]), f"unchanged {key} belongs in invariants")
    return case


def check_run(path, role, case, issues):
    run = read_json(path.read_bytes(), "artifact sha256 stimulus observed modeled")
    require(text(run["artifact"]), f"{role} missing artifact path")
    artifact = path.parent / run["artifact"]
    require(artifact.is_file() and artifact.stat().st_size, f"{role} requires a nonempty package")
    sha = hashlib.sha256()
    with artifact.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            sha.update(chunk)
    if sha.hexdigest() != digest(run["sha256"]):
        issues.append(f"{role} package digest mismatch")

    modeled = run["modeled"]
    require(isinstance(modeled, list) and all(map(text, modeled)) and len(set(modeled)) == len(modeled),
            f"{role} modeled must list distinct model names")
    require(isinstance(run["observed"], dict), f"{role} observed must be an object")
    if canonical(run["stimulus"]) != canonical(case["stimulus"]):
        issues.append(f"{role} stimulus differs from frozen case")
    for field in (role, "invariants"):
        for key, expected in case[field].items():
            if key not in run["observed"]:
                issues.append(f"{role} missing {key}")
            elif canonical(run["observed"][key]) != canonical(expected):
                issues.append(f"{role} {key} mismatch")
    return {"sha256": sha.hexdigest(), "modeled": sorted(modeled)}


def compare(args):
    raw = args.case.read_bytes()
    case = read_case(raw)
    case_sha = hashlib.sha256(raw).hexdigest()
    issues = []
    if args.case_sha256 is not None and digest(args.case_sha256) != case_sha:
        issues.append("case digest mismatch")
    before = check_run(args.before, "before", case, issues)
    after = check_run(args.after, "after", case, issues)
    if before["sha256"] == after["sha256"]:
        issues.append("identical package bytes")
    if before["modeled"] != after["modeled"]:
        issues.append("modeled dependencies differ")
    return {
        "scope": "offline report comparison only",
        "case": case["name"], "source": case["source"], "case_sha256": case_sha,
        "before": before, "after": after, "issues": issues,
        "status": "mismatch" if issues else "matched",
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for field in ("case", "before", "after"):
        parser.add_argument(field, type=Path, help=f"{field} JSON file")
    parser.add_argument("--case-sha256", help="SHA-256 recorded before the runs")
    try:
        result = compare(parser.parse_args())
    except (ValueError, OSError, RecursionError) as exc:
        print(json.dumps({"status": "invalid", "error": str(exc)}))
        return 2
    print(json.dumps(result, indent=2))
    return int(bool(result["issues"]))


if __name__ == "__main__":
    raise SystemExit(main())

"""Rank observation tables by the largest set of indistinguishable causes."""
import argparse
import json
from pathlib import Path


def rank(table):
    if not isinstance(table, dict):
        raise ValueError("expected an object")
    causes, checks = table.get("causes"), table.get("checks")
    if (not isinstance(causes, list) or len(causes) < 2 or
            not all(isinstance(c, str) and c.strip() for c in causes)
            or len(set(causes)) != len(causes)):
        raise ValueError("provide at least two distinct causes")
    if not isinstance(checks, dict) or not checks:
        raise ValueError("expected named checks")
    results = []
    for name, answers in checks.items():
        if (not name.strip() or not isinstance(answers, list) or len(answers) != len(causes)
                or any(a is not None and (not isinstance(a, str) or not a.strip()) for a in answers)):
            raise ValueError(f"{name!r} needs one outcome string or null per cause")
        unknowns = [c for c, a in zip(causes, answers) if a is None]
        outcomes = {a: [c for c, v in zip(causes, answers) if v is None or v == a]
                    for a in sorted(set(answers) - {None})}
        worst = max((len(cs) for cs in outcomes.values()), default=len(causes))
        results.append(dict(check=name, worst_remaining=worst, guaranteed_eliminations=len(causes)-worst,
                            predictions=outcomes, unknowns=unknowns))
    return sorted(results, key=lambda row: (row["worst_remaining"], row["check"]))


def unique_keys(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate key " + key)
        result[key] = value
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    args = parser.parse_args()
    try:
        table = json.loads(args.file.read_text(encoding="utf-8-sig"), object_pairs_hook=unique_keys)
        print(json.dumps(rank(table), indent=2))
    except (OSError, ValueError) as exc:
        parser.error(str(exc))

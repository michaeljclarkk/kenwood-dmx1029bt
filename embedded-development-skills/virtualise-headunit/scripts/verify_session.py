"""Check paired, locally recorded virtual head-unit sessions. Never executes firmware."""
import argparse
import hashlib
import json
from pathlib import Path


def check(condition, message):
    if not condition:
        raise ValueError(message)


def unique(pairs):
    result = dict(pairs)
    check(len(result) == len(pairs), "duplicate JSON key")
    return result


def verify_file(root, record, key):
    name = record.get(key)
    check(isinstance(name, str) and name.strip(), f"missing {key} path")
    file = root / name
    check(file.is_file() and file.stat().st_size > 0, f"missing or empty {name}")
    sha = hashlib.sha256()
    with file.open("rb") as source:
        for block in iter(lambda: source.read(1024 * 1024), b""):
            sha.update(block)
    digest = sha.hexdigest()
    check(digest == record.get("sha256"), f"digest mismatch for {name}")
    return digest


def read_session(path, required_guest=None):
    row = json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=unique)
    check(isinstance(row, dict), "expected a report object")
    image = verify_file(path.parent, row, "image")
    events, inputs, modeled = (row.get(k) for k in ("events", "stimulus", "modeled"))
    check(isinstance(inputs, list) and inputs, "missing stimulus")
    check(isinstance(modeled, list) and all(isinstance(x, str) and x.strip() for x in modeled)
          and len(set(modeled)) == len(modeled), "expected distinct modeled service names")
    check(isinstance(events, list), "expected events")
    sequence = [("guest", "home"), ("guest", "input")]
    if required_guest:
        check(required_guest not in ("home", "input", "return"), "reserved guest name")
        sequence.append(("guest", required_guest))
    sequence.extend([("frame", "destination"), ("guest", "return")])
    pcs = {}
    destination = None
    end = None
    for event in events:
        check(isinstance(event, dict), "invalid event")
        kind, name = event.get("kind"), event.get("name")
        check(isinstance(name, str) and name.strip() and isinstance(kind, str) and kind.strip(),
              "event needs a kind and name")
        if kind == "guest":
            pc = event.get("pc")
            check(type(pc) is int and 0 <= pc < 2**64, f"invalid guest PC in {name}")
        if (kind, name) == ("frame", "destination"):
            check(destination is None, "duplicate destination")
            destination = verify_file(path.parent, event, "path")
            check(destination != image, "image reused as frame")
        if (kind, name) == ("frame", "end"):
            check(not sequence and end is None, "premature or duplicate end frame")
            end = verify_file(path.parent, event, "path")
            check(end != image, "image reused as end frame")
        if sequence and (kind, name) == sequence[0]:
            sequence.pop(0)
            if kind == "guest":
                pcs[name] = hex(pc)
    check(not sequence, f"missing or out-of-order events {sequence}")
    return (dict(image=image, destination=destination, end=end, guest_pcs=pcs),
            json.dumps(inputs, sort_keys=True, allow_nan=False), sorted(modeled))


def verify(stock, repacked, required_guest=None):
    before, inputs, services = read_session(stock)
    after, repeated, models = read_session(repacked, required_guest)
    check(inputs == repeated, "different stimulus")
    check(services == models, "different modeled services")
    check(before["image"] != after["image"], "identical images")
    check(before["destination"] != after["destination"], "identical destination files")
    check(bool(before["end"]) == bool(after["end"]), "end frame missing from one run")
    return {"scope": "report order and file identity only", "stock": before,
            "repacked": after, "modeled": services}


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("stock", type=Path)
    cli.add_argument("repacked", type=Path)
    cli.add_argument("--require-guest", metavar="NAME",
                     help="require an additional named guest event after repacked input")
    args = cli.parse_args()
    try:
        print(json.dumps(verify(args.stock, args.repacked, args.require_guest), indent=2))
    except (OSError, ValueError, RecursionError) as error:
        cli.exit(1, f"Session evidence failed: {error}\n")

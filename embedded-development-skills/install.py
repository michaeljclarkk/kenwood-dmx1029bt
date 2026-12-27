"""Install the eight skills as siblings. Never replace a different skill."""
import argparse
import os
from pathlib import Path
import shutil
import tempfile

ROOT = Path(__file__).resolve().parent
SKILLS = {
    "firmware-roundtrip": ["scripts/check_roundtrip.py", "scripts/legacy_images.py"],
    "firmware-emulation": ["scripts/check_replay.py", "references/replay.md"],
    "virtualise-headunit": ["scripts/verify_session.py"],
    "embedded-feature-integration": [],
    "embedded-ui": ["scripts/panel.py", "scripts/panel.html.in"],
    "hardware-feedback-loop": ["scripts/choose_probe.py"],
    "specialisations/android-auto-retrofit": [],
    "specialisations/allwinner-melis": ["scripts/inventory.py"],
}


def sources():
    for path, resources in SKILLS.items():
        yield ROOT/path, ["SKILL.md", "agents/openai.yaml", *resources]


def install(dest):
    todo = []
    for src, files in sources():
        where = dest/src.name
        for name in files:
            if not (src/name).is_file():
                raise ValueError(f"incomplete source {src/name}")
        if where.is_symlink():
            raise ValueError(f"will not replace a link at {where}")
        if where.exists():
            if any(not (where/name).is_file() or (where/name).read_bytes() !=
                   (src/name).read_bytes() for name in files):
                raise ValueError(f"existing files differ at {where}. No skills replaced.")
            print("Already present", where)
        else:
            todo.append((src, files, where))
    dest.mkdir(parents=True, exist_ok=True)
    for src, files, where in todo:
        with tempfile.TemporaryDirectory(dir=dest, prefix=".install-") as work:
            temp = Path(work)/src.name
            for name in files:
                (temp/name).parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(src/name, temp/name)
            if where.exists() or where.is_symlink():
                raise ValueError(f"destination already exists at {where}")
            temp.rename(where)
        print("Installed", where)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    home = Path(os.environ.get("CODEX_HOME") or Path.home()/".codex")
    parser.add_argument("--dest", type=Path, default=home/"skills",
                        help="alternative skills directory")
    args = parser.parse_args()
    try:
        install(args.dest.expanduser())
    except (ValueError, OSError) as err:
        parser.error(str(err))

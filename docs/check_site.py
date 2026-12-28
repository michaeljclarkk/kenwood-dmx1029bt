"""Check the site in the current directory immediately before the Pages upload."""
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
import sys


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.images = []
        self.frames = []
        self.meta = {}

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if "id" in attr:
            self.ids.add(attr["id"])
        if tag == "img":
            if not attr.get("alt"):
                raise ValueError("Image needs alt text")
            self.images.append(attr["src"])
        if tag == "a":
            self.links.append(attr["href"])
        if tag == "iframe":
            self.frames.append(attr["src"])
        if tag == "meta":
            self.meta[attr.get("property") or attr.get("name")] = attr.get("content")
        if tag == "link" and attr.get("rel") == "canonical":
            self.meta["canonical"] = attr["href"]


def check(base, repo):
    docs = Path(__file__).resolve().parent
    page = Page()
    page.feed(Path("index.html").read_text(encoding="utf-8"))
    url = base.rstrip("/") + "/"
    for key in ("canonical", "og:url"):
        if page.meta.get(key) != url:
            raise ValueError(f"Wrong {key} URL")
    for key in ("og:image", "twitter:image"):
        if page.meta.get(key) != url + "images/13-liberty.png":
            raise ValueError(f"Wrong {key} URL")

    expected = {"index.html"}
    if page.frames != ["preview/index.html"] or "#demo" not in page.links or page.frames[0] not in page.links:
        raise ValueError("Missing touchscreen demo or link")
    for name in ("preview/index.html", "preview/receiver.js"):
        if Path(name).read_bytes() != (docs / name).read_bytes():
            raise ValueError(f"Unexpected demo content in {name}")
        expected.add(name)
    lines = (docs / "images.sha256").read_text(encoding="ascii").splitlines()
    if len(page.images) != len(lines) or len(lines) != 18:
        raise ValueError("Missing or extra images")
    for src, line in zip(page.images, lines):
        digest, name = line.split("  ")
        if name not in page.links or sha256(Path(name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"Wrong full-size image for {name}")
        if src not in (name, name.replace(".png", ".webp")) or not Path(src).stat().st_size:
            raise ValueError(f"Wrong inline image for {name}")
        expected.update([name, src])

    prefix = repo.rstrip("/") + "/blob/main/"
    if prefix + "embedded-development-skills/README.md" not in page.links:
        raise ValueError("Missing skills link")
    for href in page.links:
        if href.startswith("#") and href[1:] in page.ids:
            continue
        if href.startswith(prefix):
            dest = (docs.parent / href[len(prefix):].split("#")[0]).resolve()
            if dest.is_relative_to(docs.parent) and dest.is_file():
                continue
        elif href in expected or href.startswith("https://"):
            continue
        raise ValueError(f"Broken link: {href}")

    files = set()
    for path in Path(".").rglob("*"):
        if path.is_symlink():
            raise ValueError(f"Unexpected link: {path}")
        if path.is_file():
            files.add(path.as_posix())
    if files != expected:
        raise ValueError(f"Unexpected or missing files: {files ^ expected}")
    print(f"Checked {len(files)} site files, {len(page.links)} links and the share URLs")


if __name__ == "__main__":
    check(*sys.argv[1:])

"""Render Headunit Hacking from the same Markdown GitHub displays."""
import argparse
import hashlib
from html import escape
from pathlib import Path
import re
import struct
from urllib.parse import urlsplit

from markdown_it import MarkdownIt
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import PythonLexer

DOCS = Path(__file__).resolve().parent
SITE_NAME = "Headunit Hacking"
SITE = DOCS.parent / "_site"
PICTURE = re.compile(r"^!\[(.*?)\]\((images/\d{2}-[a-z0-9-]+\.png)\)\n\*(.*?)\*$", re.M)
CHAPTERS = (
    "The headunit", "Finding the bitmap", "The sixth button", "USB and Melis",
    "Getting a picture", "Playing audio", "The pillar mic", "Liberty STi",
    "Live OBD", "Play and Pause", "Sharing", "Credits", "That email",
)
SUMMARY = ("I went looking for a hidden menu on my Kenwood DMX1029BT. I ended up "
           "running its RISC-V code on my PC, adding wired Android Auto and "
           "building a live OBD dashboard for my Subaru Liberty.")
COVER = "images/13-liberty.png"


def reviewed_images(article):
    shots = PICTURE.findall(article)
    names = [name for _, name, _ in shots]
    manifest = (DOCS / "images.sha256").read_text(encoding="ascii").splitlines()
    if (len(names) != 18 or len(manifest) != len(names) or COVER not in names
            or article.count("![") != len(names)):
        raise ValueError("Check the 18 figure captions and their review list")
    if (DOCS / "images").is_symlink():
        raise ValueError("Expected a local images directory")
    photos = {}
    for number, (line, name) in enumerate(zip(manifest, names), 1):
        path = DOCS / name
        if path.is_symlink() or not name.startswith(f"images/{number:02}-"):
            raise ValueError(f"Unexpected image path or sequence for {name}")
        data = path.read_bytes()
        if line != f"{hashlib.sha256(data).hexdigest()}  {name}":
            raise ValueError(f"Image changed since review: {name}")
        photos[name] = data
    return photos


def dimensions(data):
    return struct.unpack_from(">II", data, 16)


def code_block(tokens, idx, options, env):
    token = tokens[idx]
    code = token.content.rstrip()
    label = "Bench notes"
    value = escape(code)
    if token.info == "python":
        label = "Python"
        value = highlight(code, PythonLexer(), HtmlFormatter(nowrap=True)).rstrip()
    return f'<div class="code"><b>{label}</b><pre><code>{value}</code></pre></div>\n'


def metadata(title, photos, base):
    tags = [
        '<meta name="theme-color" content="#101115">',
        f'<meta name="description" content="{escape(SUMMARY)}">',
        '<meta property="og:type" content="article">',
        '<meta property="og:locale" content="en_AU">',
        f'<meta property="og:site_name" content="{SITE_NAME}">',
        f'<meta property="og:title" content="{escape(title)}">',
        f'<meta property="og:description" content="{escape(SUMMARY)}">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{escape(title)}">',
        f'<meta name="twitter:description" content="{escape(SUMMARY)}">',
    ]
    if base:
        url = escape(base.rstrip("/") + "/")
        w, h = dimensions(photos[COVER])
        alt = "The Liberty STi launcher on my Kenwood DMX1029BT in the car"
        tags += [
            f'<link rel="canonical" href="{url}">',
            f'<meta property="og:url" content="{url}">',
            f'<meta property="og:image" content="{url}{COVER}">',
            '<meta property="og:image:type" content="image/png">',
            f'<meta property="og:image:width" content="{w}">',
            f'<meta property="og:image:height" content="{h}">',
            f'<meta property="og:image:alt" content="{alt}">',
            f'<meta name="twitter:image" content="{url}{COVER}">',
            f'<meta name="twitter:image:alt" content="{alt}">',
        ]
    return "\n".join(tags)


PREVIEW = """<section id="demo" aria-labelledby="demo-title">
<h3 id="demo-title">Have a play with it</h3>
<p>Swipe left, tap <strong>OBD</strong> and change <strong>Cruise</strong> to <strong>High RPM</strong>.
Or tap the clock and see what happens.</p>
<iframe title="Liberty STi V5 interactive headunit" src="preview/index.html" loading="lazy" allowfullscreen></iframe>
<a href="preview/index.html" target="_blank" rel="noopener">Open full size ↗</a>
<p>I redrew the factory graphics for this demo. The engine readings are simulated. In the car, my phone supplies the Android Auto screen.</p>
</section>"""


def preview_files():
    files = {}
    for name in ("preview/index.html", "preview/receiver.js"):
        source = DOCS / name
        if source.parent.is_symlink() or source.is_symlink():
            raise ValueError(f"Unexpected preview link at {name}")
        files[name] = source.read_bytes()
    return files


def render(article, photos, base="", repo="", webp=False):
    title, strap, body = article.strip().split("\n\n", 2)
    title = title.removeprefix("# ")
    lead, rest = title.split(". ", 1)
    md = MarkdownIt("commonmark", {"html": False}).enable("table")
    md.renderer.rules["fence"] = code_block
    figures = {name: (alt, caption) for alt, name, caption in PICTURE.findall(article)}

    def figure(match):
        name = match[1]
        alt, caption = figures[name]
        kind, detail = caption.split(" · ", 1)
        num = Path(name).stem[:2]
        w, h = dimensions(photos[name])
        loading = "eager" if num == "01" else "lazy"
        src = name.replace(".png", ".webp") if webp and len(photos[name]) > 350000 else name
        return (f'<figure class="i{num}"><a href="{name}" aria-label="Enlarge figure {num}">'
                f'<img src="{src}" width="{w}" height="{h}" alt="{escape(alt)}" '
                f'loading="{loading}" decoding="async"></a>'
                f'<figcaption><b>{num} &nbsp; {escape(kind)}</b> '
                f'{md.renderInline(detail)}</figcaption></figure>')

    def group(match):
        return f'<div class="photos n{match[0].count("<figure ")}">{match[0]}</div>'

    nav = []

    def chapter(match):
        i = len(nav)
        num = f"{i+1:02}" if i < 10 else ("+" if i == 10 else "↗")
        label = match[1].split(" / ", 1)[-1]
        nav.append(f'<a href="#s{i}"><span>{num}</span>{CHAPTERS[i]}</a>')
        return f'<h2 id="s{i}"><small>{num}</small>{label}</h2>'

    html = md.render(body)
    html = re.sub(r'<p><img src="(images/[^"]+)"[^\n]+\n<em>.*?</em></p>', figure, html)
    html = re.sub(r"(?:<figure [\s\S]*?</figure>\s*)+", group, html)
    html = re.sub("<h2>(.*?)</h2>", chapter, html)
    html = html.replace('<h2 id="s0">', PREVIEW + '\n<h2 id="s0">', 1)
    if len(nav) != len(CHAPTERS) or html.count("<figure ") != len(photos):
        raise ValueError("Check the chapter list and figure markup")
    html = html.replace("<table>", '<div class="table"><table>').replace("</table>", "</table></div>")
    source = "../docs/README.md"
    skills = "../embedded-development-skills/README.md"
    if repo:
        prefix = escape(repo.rstrip("/")) + "/blob/main/"
        html = html.replace('href="../', f'href="{prefix}')
        skills = prefix + skills[3:]
        source = prefix + source[3:]
    css = (DOCS / "style.css").read_text(encoding="utf-8")
    css += HtmlFormatter(style="github-dark").get_style_defs(".code")
    return f"""<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{SITE_NAME} | {escape(title)}</title>
{metadata(title, photos, base)}
<style>{css}</style>
</head>
<body id="top"><div class="progress"></div>
<header><div><a href="#top"><i aria-hidden="true"></i>Headunit <em>Hacking</em></a>
<span>KENWOOD &nbsp; / &nbsp; DMX1029BT-M</span><a href="#contents">CONTENTS ↓</a></div></header>
<div class="wrap"><main>
<div class="intro"><p>2005 SUBARU LIBERTY 3.0R &nbsp; / &nbsp; V5.0</p>
<h1>{escape(lead)}.<br><span>{escape(rest)}</span></h1>
<a class="try" href="#demo">Try the touchscreen ↓</a>
</div>
<article>{html}</article>
<footer><a href="#top">Back to the start ↑</a><a href="{skills}">Eight skills ↗</a>
<a href="{source}">Markdown ↗</a></footer>
</main><aside id="contents"><h4>In this build log</h4>{''.join(nav)}</aside></div>
<script>
const links=[...document.querySelectorAll('aside a')], items=[...document.querySelectorAll('h2')];
function position(){{
 const i=items.filter(it=>it.getBoundingClientRect().top<165).length-1;
 links.forEach((a,n)=>a.classList.toggle('on',i===n));
 document.querySelector('.progress').style.width=(scrollY/Math.max(document.documentElement.scrollHeight-innerHeight,1)*100)+'%';
}}
window.addEventListener('scroll',position,{{passive:true}});window.addEventListener('load',position);position();
</script></body></html>
"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", default="")
    parser.add_argument("--repository-url", default="")
    parser.add_argument("--webp", action="store_true", help="Use with the Pages WebP conversion step")
    args = parser.parse_args()
    if args.base_url or args.repository_url:
        for address in [args.base_url, args.repository_url]:
            url = urlsplit(address)
            if url.scheme != "https" or not url.hostname or url.query or url.fragment:
                parser.error("Provide both the HTTPS Pages URL and HTTPS repository URL")
    article = (DOCS / "README.md").read_text(encoding="utf-8")
    photos = reviewed_images(article)
    html = render(article, photos, args.base_url, args.repository_url, args.webp)
    if SITE.is_symlink() or (SITE / "images").is_symlink() or (SITE / "preview").is_symlink():
        raise ValueError("Refusing a linked output directory")
    (SITE / "images").mkdir(parents=True, exist_ok=True)
    (SITE / "preview").mkdir(exist_ok=True)
    output = {"index.html": html.encode("utf-8"), **photos, **preview_files()}
    for name, data in output.items():
        dest = SITE / name
        if dest.is_symlink():
            raise ValueError(f"Unexpected symbolic link at {name}")
        dest.write_bytes(data)
    print(f"Built {SITE / 'index.html'} with {len(photos)} reviewed images")


if __name__ == "__main__":
    main()

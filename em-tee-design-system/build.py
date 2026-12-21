#!/usr/bin/env python3
"""Joins the base and one brand into a single rules file and a preview.

Usage: python3 build.py em-tee
Writes to the built folder: <brand>-DESIGN.md (rules), <brand>-preview.html (components),
<brand>-website.html and <brand>-case-study.html (website sections).
A brand with website/site.json also gets <brand>-site, a folder ready to put online
"""
import json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
read = lambda p: (ROOT / p).read_text(encoding="utf-8")

# text color, background, lowest allowed contrast
PAIRS = [
    ("text", "canvas", 4.5), ("text", "surface", 4.5), ("text", "raised", 4.5),
    ("text", "hover", 4.5), ("text", "pressed", 4.5), ("heading", "canvas", 4.5),
    ("label", "surface", 4.5), ("text-2", "canvas", 4.5), ("text-2", "surface", 4.5),
    ("placeholder", "surface", 4.5), ("on-locked", "locked", 4.5),
    ("link", "canvas", 4.5), ("link", "surface", 4.5), ("link-visited", "canvas", 4.5),
    ("on-action", "action", 4.5), ("on-action", "action-hover", 4.5), ("on-action", "action-pressed", 4.5),
    ("error", "surface", 4.5), ("error", "error-tint", 4.5), ("on-error", "error", 4.5),
    ("on-error", "error-hover", 4.5), ("on-error", "error-pressed", 4.5),
    ("on-hero", "hero", 4.5), ("on-hero-action", "hero-action", 4.5),
    ("on-hero-action", "hero-action-hover", 4.5), ("on-hero-action", "hero-action-pressed", 4.5),
    ("hero-action", "hero", 3), ("control-border", "surface", 3), ("action", "canvas", 3),
    ("action", "surface", 3), ("success", "surface", 3), ("warning", "surface", 3),
] + [(f"chart-{n}", "surface", 3) for n in range(1, 6)]


def tokens(css, theme):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    block = re.search(r"\[data-theme=" + theme + r"\]\s*\{(.*?)\n\}", css, re.S)[1]
    return dict(re.findall(r"--([\w-]+):\s*(url\(\".*?\"\)|[^;]+);", block))


def luminance(color):
    parts = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in parts]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def check(css, starter):
    problems = []
    for theme in ("light", "dark"):
        have = tokens(css, theme)
        need = tokens(starter, theme)
        problems += [f"{theme}: --{t} is missing" for t in need if t not in have]
        for front, back, floor in PAIRS:
            name = front if front.startswith("chart") else "color-" + front
            a, b = have.get(name, ""), have.get("color-" + back, "")
            if not all(re.fullmatch(r"#[0-9A-Fa-f]{6}", c) for c in (a, b)):
                if a and b:
                    problems.append(f"{theme}: write --{name} and --color-{back} as six-digit hex")
                continue
            hi, lo = sorted((luminance(a), luminance(b)), reverse=True)
            ratio = (hi + 0.05) / (lo + 0.05)
            if ratio < floor:
                problems.append(f"{theme}: --{name} on --color-{back} is {ratio:.2f}, needs {floor}")
    missing = [f for f in ("--font-heading", "--font-body", "--tracking-display") if f not in css]
    return problems + [f"{f} is missing" for f in missing]


def main(brand):
    folder = ROOT / "brands" / brand
    if not folder.is_dir():
        sys.exit(f'There is no brand called "{brand}" in the brands folder.')
    css, rules = read(f"brands/{brand}/brand.css"), read(f"brands/{brand}/BRAND.md")
    problems = check(css, read("brands/_starter/brand.css"))
    if problems:
        sys.exit("Nothing was built. Fix these in brand.css:\n- " + "\n- ".join(problems))

    name = re.match(r"# (.+?) Brand\n", rules)[1]

    def part(n):
        for p in (folder / "preview" / n, folder / "website" / n):
            if p.exists():
                return p.read_text(encoding="utf-8").strip("\n")

    def icon(m):
        return read(f"base/icons/combined/{m[1]}.svg").strip().replace("<svg ", '<svg aria-hidden="true" ', 1)

    links = {"website": f"{brand}-website.html", "case": f"{brand}-case-study.html", "system": f"{brand}-preview.html",
             "images": f"../brands/{brand}/website/images"}

    def fill(text, theme="light"):
        text = text.replace("{{theme}}", theme).replace("{{Theme}}", theme.title()).replace("{{t}}", theme[0])
        text = re.sub(r"<!--part ([\w-]+)-->(.*?)<!--/part-->",
                      lambda m: m[2] if (x := part(m[1] + ".html")) is None else x, text, flags=re.S)
        text = re.sub(r"\{\{icon:([\w-]+)\}\}", icon, text)
        for word, target in links.items():
            text = text.replace("{{" + word + "}}", target)
        return text.replace("{{name}}", name)

    def document(title, styles, body, script, extra=""):
        return (f'<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1">'
                f"<title>{title}</title>{extra or part('head.html') or ''}\n<style>\n" + "\n".join(styles) +
                f"</style>{body}<script>{script}</script></html>\n")

    def preview(title, extra=""):
        page = read("preview/page.html")
        themed = re.search(r"<!--themes-->(.*?)<!--/themes-->", page, re.S)
        body = fill(page[:themed.start()]) + fill(themed[1]) + fill(themed[1], "dark") + fill(page[themed.end():].replace("@@", re.search(r"<!--part system-links-->.*?<!--/part-->", page, re.S)[0]))
        styles = [read("base/tokens.css"), css, read("preview/page.css"), part("preview.css") or ""]
        return document(title, styles, body, (part("preview.js") or "") + "\n" + read("preview/page.js") + "\n" + (part("header.js") or ""), extra)

    def website(kind, title, extra="", bar=True):
        styles = [read("base/tokens.css"), css, read("base/website.css"), part("website.css") or ""]
        top = fill(read("preview/website-bar.html")).replace(f'href="{brand}-{kind}.html"', f'href="{brand}-{kind}.html" aria-current=page')
        return document(title, styles, (top if bar else "") + fill(read(f"preview/{kind}.html")), read("preview/website.js") + "\n" + (part("header.js") or ""), extra)

    html = preview(f"{name} design preview")
    site = {"website": website("website", name), "case-study": website("case-study", f"Case study, {name}")}

    base = read("base/BASE.md").split("\n", 1)[1]
    joined = (f"# {name} Design System\n\nBuilt from `BRAND.md` and `BASE.md`. Change those files, not this one.\n\n"
              f"# Part 1: The {name} brand\n{rules.split(chr(10), 1)[1].rstrip()}\n\n# Part 2: The base\n{base}")
    out = ROOT / "built"
    out.mkdir(exist_ok=True)
    (out / f"{brand}-preview.html").write_text(html, encoding="utf-8")
    for kind, text in site.items():
        (out / f"{brand}-{kind}.html").write_text(text, encoding="utf-8")
    (out / f"{brand}-DESIGN.md").write_text(joined, encoding="utf-8")

    config = folder / "website" / "site.json"
    if config.exists():
        about = json.loads(config.read_text(encoding="utf-8"))
        links.update(website="/services", case="/case-study", system="/", images="/images")
        folder_out = out / f"{brand}-site"
        shutil.rmtree(folder_out, ignore_errors=True)
        shutil.copytree(folder / "website" / "images", folder_out / "images")
        if (folder / "website" / "fonts").exists():
            shutil.copytree(folder / "website" / "fonts", folder_out / "fonts")
        shutil.copy(folder / "logo" / "favicon.svg", folder_out / "favicon.svg")

        def head(path, title, about=about):
            return (f'<meta name=description content="{about["description"]}"><link rel=canonical href="{about["url"]}{path}">'
                    f'<link rel=icon href="/favicon.svg" type="image/svg+xml"><meta property="og:title" content="{title}">'
                    f'<meta property="og:description" content="{about["description"]}"><meta property="og:image" content="{about["url"]}/images/share.png">'
                    f"<style>{part('fonts.css') or ''}</style>")
        case, system = f"Design system case study | {name}", f"{name} design system"
        pages = {"index": preview(system, head("/", system, {**about, "description": about["system"]})),
                 "case-study": website("case-study", case, head("/case-study", case), bar=False),
                 "services": website("website", about["title"], head("/services", about["title"]), bar=False)}
        for page, text in pages.items():
            (folder_out / f"{page}.html").write_text(text, encoding="utf-8")
        paths = "".join(f"<url><loc>{about['url']}{p}</loc></url>" for p in ("/", "/case-study", "/services"))
        (folder_out / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{paths}</urlset>\n')
        (folder_out / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {about['url']}/sitemap.xml\n")
    print(f"Built {brand}: every color is there and every contrast check passed.")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "em-tee")

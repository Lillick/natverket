#!/usr/bin/env python3
"""Dependency-free smoke checks for the AI HQ static pages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGES = [ROOT / "index.html", ROOT / "byra" / "index.html", ROOT / "preview" / "index.html"]
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.duplicates = []
        self.hrefs = []
        self.forms = 0
        self.buttons = 0

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        element_id = values.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicates.append(element_id)
            self.ids.add(element_id)
        if tag == "a" and values.get("href") is not None:
            self.hrefs.append(values["href"])
        if tag == "form":
            self.forms += 1
        if tag == "button":
            self.buttons += 1

def target_for(page, href):
    parsed = urlparse(href)
    if parsed.scheme or parsed.netloc or href.startswith("data:") or href.startswith("javascript:"):
        return None
    path = parsed.path
    if not path:
        return None
    if path.startswith("/"):
        target = ROOT / path.lstrip("/")
    else:
        target = page.parent / path
    if target.is_dir():
        target = target / "index.html"
    elif not target.suffix:
        target = target / "index.html"
    return target.resolve()

def main():
    errors = []
    parsed_pages = {}
    for page in PAGES:
        if not page.exists():
            errors.append(f"MISSING PAGE: {page.relative_to(ROOT)}")
            continue
        parser = PageParser()
        parser.feed(page.read_text(encoding="utf-8"))
        parsed_pages[page.resolve()] = parser
        for duplicate in parser.duplicates:
            errors.append(f"DUPLICATE ID in {page.relative_to(ROOT)}: {duplicate}")

    for page, parser in parsed_pages.items():
        for href in parser.hrefs:
            if href.startswith("#"):
                fragment = href[1:]
                if fragment and fragment not in parser.ids:
                    errors.append(f"BROKEN ANCHOR in {page.relative_to(ROOT)}: {href}")
                continue
            target = target_for(page, href)
            if target is not None and not target.exists():
                errors.append(f"BROKEN LOCAL LINK in {page.relative_to(ROOT)}: {href}")

    if errors:
        print("\n".join(errors))
        return 1
    print("AI HQ static smoke checks passed.")
    for page, parser in parsed_pages.items():
        print(f"- {page.relative_to(ROOT)}: {len(parser.ids)} IDs, {len(parser.hrefs)} links, {parser.forms} forms, {parser.buttons} buttons")
    return 0

if __name__ == "__main__":
    sys.exit(main())

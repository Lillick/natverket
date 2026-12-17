#!/usr/bin/env python3
"""Dependency-free smoke checks for the AI HQ static pages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import sys
import re

ROOT = Path(__file__).resolve().parents[1]
PAGES = [ROOT / "index.html", ROOT / "byra" / "index.html", ROOT / "preview" / "index.html"]
CLIENT_SECRET_PATTERNS = {
    "Supabase service-role key": re.compile(r"\bservice_role\b", re.IGNORECASE),
    "Stripe live secret key": re.compile(r"\bsk_live_[A-Za-z0-9]+"),
    "Stripe webhook secret": re.compile(r"\bwhsec_[A-Za-z0-9]+"),
    "AWS access key": re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
}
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
        source = page.read_text(encoding="utf-8")
        for label, pattern in CLIENT_SECRET_PATTERNS.items():
            if pattern.search(source):
                errors.append(f"CLIENT SECRET RISK in {page.relative_to(ROOT)}: {label}")
        parser = PageParser()
        parser.feed(source)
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

    dashboard = ROOT / "index.html"
    if dashboard.exists():
        dashboard_source = dashboard.read_text(encoding="utf-8")
        for required_notice in ("Inget skickas utan ditt godkännande", "Inga riktiga kunduppgifter visas i prototypen"):
            if required_notice not in dashboard_source:
                errors.append(f"MISSING SAFETY NOTICE in index.html: {required_notice}")

    # Backend foundation checks: fail closed and keep secrets server-side.
    backend_files = [
        ROOT.parent / "api" / "ai-hq" / "data.js",
        ROOT.parent / "api" / "ai-hq" / "health.js",
        ROOT.parent / "api" / "ai-hq" / "_lib" / "owner.js",
        ROOT / "supabase" / "migrations" / "202612170001_ai_hq_private_workspace.sql",
        ROOT / "BACKEND-SETUP.md",
    ]
    for path in backend_files:
        if not path.exists():
            errors.append(f"MISSING BACKEND FILE: {path.relative_to(ROOT.parent)}")

    owner_api = ROOT.parent / "api" / "ai-hq" / "_lib" / "owner.js"
    if owner_api.exists():
        source = owner_api.read_text(encoding="utf-8")
        for required in ("AI_HQ_OWNER_USER_ID", "/auth/v1/user", "Owner access only", "SUPABASE_SERVICE_ROLE_KEY"):
            if required not in source:
                errors.append(f"MISSING OWNER API GUARD: {required}")

    migration = ROOT / "supabase" / "migrations" / "202612170001_ai_hq_private_workspace.sql"
    if migration.exists():
        sql = migration.read_text(encoding="utf-8").lower()
        for table in ("ai_hq_tasks", "ai_hq_leads", "ai_hq_approvals", "ai_hq_finance_entries", "ai_hq_activity"):
            if f"alter table public.{table} enable row level security" not in sql:
                errors.append(f"RLS NOT ENABLED: {table}")
        if "revoke all on public.ai_hq_tasks" not in sql:
            errors.append("MISSING EXPLICIT DATA API REVOKE")

    for path in (ROOT / "index.html", ROOT / "preview" / "index.html", ROOT / "byra" / "index.html"):
        if path.exists():
            source = path.read_text(encoding="utf-8")
            if "SUPABASE_SERVICE_ROLE_KEY" in source or "service_role" in source.lower():
                errors.append(f"SERVER SECRET REFERENCE IN CLIENT PAGE: {path.relative_to(ROOT)}")

    if errors:
        print("\n".join(errors))
        return 1
    print("AI HQ static and backend-foundation smoke checks passed.")
    for page, parser in parsed_pages.items():
        print(f"- {page.relative_to(ROOT)}: {len(parser.ids)} IDs, {len(parser.hrefs)} links, {parser.forms} forms, {parser.buttons} buttons")
    return 0

if __name__ == "__main__":
    sys.exit(main())

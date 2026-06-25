#!/usr/bin/env python3
"""
BioGenAI Solutions — Static Site Build Script
Usage: python build/build.py
Reads content/content.json + src/templates/*.html → writes dist/
"""

import json
import os
import shutil
import sys
from datetime import datetime
from pathlib import Path

# ── Require Jinja2 ──
try:
    from jinja2 import Environment, FileSystemLoader, select_autoescape
except ImportError:
    print("ERROR: Jinja2 is required. Install it with:  pip install jinja2")
    sys.exit(1)

ROOT = Path(__file__).parent.parent

def load_content():
    content_path = ROOT / "content" / "content.json"
    if not content_path.exists():
        print(f"ERROR: content.json not found at {content_path}")
        sys.exit(1)
    with open(content_path, encoding="utf-8") as f:
        return json.load(f)

def setup_dist():
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    return dist

def copy_static(dist):
    for folder in ("css", "js", "assets"):
        src = ROOT / "src" / folder
        dst = dist / folder
        if src.exists():
            if dst.exists():
                shutil.rmtree(dst)
            shutil.copytree(src, dst)
            print(f"  Copied  src/{folder}/ → dist/{folder}/")

PAGES = [
    # (template_file, output_file, url_for_active_nav)
    ("index.html",          "index.html",          "/"),
    ("solutions.html",      "solutions.html",       "/solutions"),
    ("services.html",       "services.html",        "/services"),
    ("research.html",       "research.html",        "/research"),
    ("news.html",           "news.html",            "/news"),
    ("contact.html",        "contact.html",         "/contact"),
    ("about.html",          "about.html",           "/about"),
    ("privacy-policy.html", "privacy-policy.html",  "/privacy-policy"),
    ("terms-of-service.html","terms-of-service.html","/terms-of-service"),
]

def build():
    print("\nBioGenAI Solutions — Build")
    print("=" * 40)

    content = load_content()
    dist    = setup_dist()
    env     = Environment(
        loader=FileSystemLoader(str(ROOT / "src" / "templates")),
        autoescape=select_autoescape(["html"]),
    )
    year = datetime.now().year

    print("\nBuilding pages:")
    for template_name, output_name, current_page in PAGES:
        tmpl = env.get_template(template_name)
        # Relative paths so pages work both as file:// and on a server
        depth = output_name.count("/")
        prefix = "../" * depth if depth > 0 else ""
        html = tmpl.render(
            content=content,
            current_page=current_page,
            year=year,
            css_path=f"{prefix}css/",
            js_path=f"{prefix}js/",
            assets_path=f"{prefix}assets/",
        )
        out  = dist / output_name
        out.write_text(html, encoding="utf-8")
        print(f"  Built   {output_name}")

    print("\nCopying static assets:")
    copy_static(dist)

    print(f"\nDone — output in dist/  ({len(PAGES)} pages built)\n")

if __name__ == "__main__":
    build()

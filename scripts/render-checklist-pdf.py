"""Render a checklist HTML source (docs/checklists/*.html) to a letter-size PDF.

Usage: python3 scripts/render-checklist-pdf.py <source.html> <output.pdf>
Needs Python Playwright with Chromium (or Chrome) and the DM Sans font installed.
"""
import pathlib
import sys

from playwright.sync_api import sync_playwright

src, out = pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve()
with sync_playwright() as p:
    try:
        browser = p.chromium.launch()
    except Exception:
        browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    page.goto(src.as_uri())
    page.wait_for_load_state("networkidle")
    page.pdf(path=str(out), format="Letter", prefer_css_page_size=True, print_background=True)
    browser.close()
print(f"wrote {out}")

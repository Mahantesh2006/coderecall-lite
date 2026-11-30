# Complete GeeksforGeeks Operating Systems Notes PDF Builder
# Exactly aligns with the GFG OS Curriculum Roadmap

import os
import sys
import subprocess
import pymupdf

# Add parent directory to path so os_modules can be imported
sys.path.insert(0, os.path.dirname(__file__))

from os_modules.styles import CSS_STYLES
from os_modules.cover_toc import get_cover_and_toc
from os_modules.module1_basics import get_module_1
from os_modules.module2_process import get_module_2
from os_modules.module3_sync import get_module_3
from os_modules.module4_deadlock import get_module_4
from os_modules.module5_threads import get_module_5
from os_modules.module6_memory import get_module_6
from os_modules.module7_disk import get_module_7
from os_modules.module8_formulas import get_module_8
from os_modules.module9_interview import get_module_9

def assemble_html(toc_pages=None):
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Operating Systems Complete Technical Reference Notes</title>
  <style>
{CSS_STYLES}
  </style>
</head>
<body>
{get_cover_and_toc(toc_pages)}
{get_module_1()}
{get_module_2()}
{get_module_3()}
{get_module_4()}
{get_module_5()}
{get_module_6()}
{get_module_7()}
{get_module_8()}
{get_module_9()}
</body>
</html>
"""
    return html

def find_chrome():
    candidates = [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"
    ]
    for c in candidates:
        if os.path.exists(c):
            return c
    raise FileNotFoundError("Could not find Chrome or Edge executable.")

def build_pdf():
    workspace = r"c:\Users\vinne\Documents\CodeRecall"
    docs_dir = os.path.join(workspace, "docs")
    os.makedirs(docs_dir, exist_ok=True)

    html_file = os.path.join(docs_dir, "full_gfg_os_notes.html")
    raw_pdf = os.path.join(docs_dir, "full_gfg_os_notes_raw.pdf")
    final_pdf = os.path.join(docs_dir, "OPERATING_SYSTEMS_NOTES.pdf")
    chrome_path = find_chrome()
    print(f"Using browser: {chrome_path}")

    # Pass 1: Render with default TOC estimates
    print("Pass 1: Assembling preliminary HTML...")
    html_p1 = assemble_html()
    with open(html_file, "w", encoding="utf-8") as f:
        f.write(html_p1)

    print("Pass 1: Rendering raw PDF via headless browser...")
    cmd = [
        chrome_path,
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={raw_pdf}",
        f"file:///{html_file.replace(os.sep, '/')}"
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0 or not os.path.exists(raw_pdf):
        print("Chrome render failed:", res.stderr)
        return

    # Measure exact page numbers where each module header appears
    print("Measuring exact page numbers with PyMuPDF...")
    doc = pymupdf.open(raw_pdf)
    total_pages_p1 = len(doc)
    print(f"Total Pages in Pass 1: {total_pages_p1}")

    module_targets = {
        "m1": "1. basics of operating systems",
        "m2": "2. process scheduling",
        "m3": "3. process synchronization",
        "m4": "4. deadlock",
        "m5": "5. multithreading",
        "m6": "6. memory management",
        "m7": "7. disk management",
        "m8": "8. operating systems master formulas",
        "m9": "9. top 25 high-yield interview questions"
    }

    measured_pages = {}
    for key, target_text in module_targets.items():
        found_page = None
        for page_idx in range(len(doc)):
            if page_idx == 1: # Skip Table of Contents on page 2
                continue
            page_text = doc[page_idx].get_text().lower()
            if target_text in page_text:
                found_page = page_idx + 1 # 1-indexed
                break
        measured_pages[key] = found_page if found_page is not None else 3
        print(f"  {target_text.upper()} -> Page {measured_pages[key]}")

    doc.close()

    # Pass 2: Re-generate HTML with exact measured page numbers
    print("\nPass 2: Re-assembling HTML with exact Table of Contents page references...")
    html_p2 = assemble_html(measured_pages)
    with open(html_file, "w", encoding="utf-8") as f:
        f.write(html_p2)

    print("Pass 2: Re-rendering raw PDF...")
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0 or not os.path.exists(raw_pdf):
        print("Pass 2 render failed:", res.stderr)
        return

    # Pass 3: Stamping running headers and footers with PyMuPDF
    print("\nPass 3: Stamping academic running headers and footers...")
    doc = pymupdf.open(raw_pdf)
    total_pages = len(doc)
    print(f"Final Page Count: {total_pages}")

    for i in range(1, total_pages): # Pages 2 to N (0-indexed: 1 to total_pages-1)
        page = doc[i]
        rect = page.rect

        # Running header: Centered "OPERATING SYSTEMS" with bottom separator rule
        h_rect = pymupdf.Rect(40, 18, rect.width - 40, 32)
        page.insert_textbox(
            h_rect,
            "OPERATING SYSTEMS",
            fontsize=8.5,
            fontname="times-bold",
            color=(0.15, 0.15, 0.15),
            align=pymupdf.TEXT_ALIGN_CENTER
        )

        page.draw_line(
            pymupdf.Point(40, 34),
            pymupdf.Point(rect.width - 40, 34),
            color=(0.7, 0.7, 0.7),
            width=0.6
        )

        # Running footer: Centered "Page X of Y"
        f_rect = pymupdf.Rect(40, rect.height - 28, rect.width - 40, rect.height - 14)
        page.insert_textbox(
            f_rect,
            f"Page {i + 1} of {total_pages}",
            fontsize=8.5,
            fontname="times-roman",
            color=(0.3, 0.3, 0.3),
            align=pymupdf.TEXT_ALIGN_CENTER
        )

    doc.save(final_pdf)
    doc.close()

    print("\n=======================================================")
    print("SUCCESS: OPERATING SYSTEMS COMPLETE NOTES PDF GENERATED!")
    print(f"Output File: {final_pdf}")
    print(f"Total Pages: {total_pages}")
    print(f"File Size:   {os.path.getsize(final_pdf)/1024:.1f} KB")
    print("=======================================================\n")

if __name__ == "__main__":
    build_pdf()

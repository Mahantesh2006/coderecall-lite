import os
import subprocess
import pypdf

test_html = r"c:\Users\vinne\Documents\CodeRecall\docs\test_page.html"
test_pdf = r"c:\Users\vinne\Documents\CodeRecall\docs\test_page.pdf"

html_content = """<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @page {
    size: A4;
    margin: 18mm 16mm 18mm 16mm;
  }
  body {
    font-family: "Times New Roman", Times, Georgia, serif;
    font-size: 10.5pt;
    line-height: 1.6;
    color: #111;
  }
  .page {
    page-break-after: always;
  }
  h1 { font-size: 18pt; margin-bottom: 8px; }
</style>
</head>
<body>
  <div class="page">
    <h1>Page 1 Content</h1>
    <p>Testing header and footer.</p>
  </div>
  <div class="page">
    <h1>Page 2 Content</h1>
    <p>Testing header and footer on second page.</p>
  </div>
</body>
</html>
"""

with open(test_html, "w", encoding="utf-8") as f:
    f.write(html_content)

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
header_html = '<div style="font-size:8pt; width:100%; border-bottom:0.8px solid #a0a0a0; padding-bottom:3px; margin: 0 40px; text-align:center; font-family:\'Times New Roman\', serif; color:#222; text-transform:uppercase; letter-spacing:1px;">OPERATING SYSTEMS</div>'
footer_html = '<div style="font-size:8pt; width:100%; text-align:center; margin: 0 40px; font-family:\'Times New Roman\', serif; color:#444;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>'

cmd = [
    chrome_path,
    "--headless=new",
    "--disable-gpu",
    f"--print-to-pdf={test_pdf}",
    "--display-header-footer",
    f"--header-template={header_html}",
    f"--footer-template={footer_html}",
    f"file:///{test_html.replace(os.sep, '/')}"
]

res = subprocess.run(cmd, capture_output=True, text=True)
print("Return code:", res.returncode)
if os.path.exists(test_pdf):
    reader = pypdf.PdfReader(test_pdf)
    print("Num pages:", len(reader.pages))
    print("Page 1 text:\n", reader.pages[0].extract_text())
    print("Page 2 text:\n", reader.pages[1].extract_text())

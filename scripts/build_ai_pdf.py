import os
import re
import subprocess
import mistune

def generate_pdf():
    workspace = r"c:\Users\vinne\Documents\CodeRecall"
    md_path = os.path.join(workspace, "docs", "ARTIFICIAL_INTELLIGENCE_NOTES.md")
    html_out = os.path.join(workspace, "docs", "artificial_intelligence_notes.html")
    pdf_out = os.path.join(workspace, "docs", "ARTIFICIAL_INTELLIGENCE_NOTES.pdf")
    chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

    with open(md_path, "r", encoding="utf-8") as f:
        md_text = f.read()

    # Pre-process markdown for math, alerts, tables, and code blocks
    # Convert mermaid blocks into visual stylized cards
    def replace_mermaid(match):
        code = match.group(1).strip()
        # Create a visually pleasing schematic representation
        lines = [line.strip() for line in code.split("\n") if line.strip()]
        html_lines = []
        for l in lines:
            if "-->" in l or "subgraph" in l or "graph" in l or "end" == l:
                clean_l = l.replace("graph LR", "").replace("graph TD", "").replace("-->", " ➔ ")
                if clean_l.strip():
                    html_lines.append(f"<div class='diag-step'>{clean_l.strip()}</div>")
            else:
                html_lines.append(f"<div class='diag-step'>{l}</div>")
        return f"<div class='diagram-card'><div class='diagram-header'>ARCHITECTURE / FLOW DIAGRAM</div><div class='diagram-body'>{''.join(html_lines)}</div></div>"

    md_text = re.sub(r"```mermaid\n(.*?)```", replace_mermaid, md_text, flags=re.DOTALL)

    # Use mistune to convert markdown to html
    markdown_parser = mistune.create_markdown(plugins=['table', 'url'])
    body_html = markdown_parser(md_text)

    # Post-process formulas: Replace $...$ and $$...$$ with clean math spans
    def math_block_repl(m):
        formula = m.group(1).strip()
        return f"<div class='math-block'><span class='katex-formula'>{formula}</span></div>"
    body_html = re.sub(r"\$\$(.*?)\$\$", math_block_repl, body_html, flags=re.DOTALL)

    def math_inline_repl(m):
        formula = m.group(1).strip()
        return f"<span class='math-inline'>{formula}</span>"
    body_html = re.sub(r"\$([^\$\n]+?)\$", math_inline_repl, body_html)

    # Replace blockquotes with alert boxes
    body_html = body_html.replace("<blockquote>", "<div class='note-box'>").replace("</blockquote>", "</div>")

    # Add page breaks before main modules (H2)
    def h2_repl(m):
        h2_tag = m.group(0)
        title = m.group(1)
        if "Module" in title:
            return f"<div class='module-divider'></div><h2 class='module-header'>{title}</h2>"
        return h2_tag
    body_html = re.sub(r"<h2>(.*?)</h2>", h2_repl, body_html)

    # Build full standalone HTML
    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Artificial Intelligence (AI) Masterclass Notes</title>
<style>
  @page {{
    size: A4;
    margin: 16mm 14mm 16mm 14mm;
  }}

  *, *::before, *::after {{
    box-sizing: border-box;
  }}

  body {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    color: #1e293b;
    background: #ffffff;
    line-height: 1.55;
    font-size: 9.3pt;
    margin: 0;
    padding: 0;
  }}

  /* Cover Page */
  .cover {{
    min-height: 258mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    padding: 24mm 18mm 18mm 18mm;
    background: linear-gradient(135deg, #090d16 0%, #111827 50%, #030712 100%);
    color: #f8fafc;
    border-radius: 8px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  }}

  .cover-top {{
    display: flex;
    flex-direction: column;
  }}

  .cover-badge {{
    display: inline-block;
    align-self: flex-start;
    padding: 6px 14px;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid #10b981;
    color: #34d399;
    font-weight: 700;
    font-size: 8.5pt;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    border-radius: 9999px;
    margin-bottom: 22px;
  }}

  .cover-title {{
    font-size: 32pt;
    font-weight: 850;
    line-height: 1.15;
    margin: 0 0 14px 0;
    background: linear-gradient(135deg, #ffffff 40%, #93c5fd 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }}

  .cover-subtitle {{
    font-size: 12pt;
    color: #94a3b8;
    line-height: 1.5;
    margin: 0 0 28px 0;
    max-width: 620px;
  }}

  .cover-grid {{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-top: 10px;
  }}

  .cover-card {{
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 13px 15px;
    border-radius: 8px;
  }}

  .cover-card h4 {{
    margin: 0 0 5px 0;
    color: #38bdf8;
    font-size: 8.5pt;
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }}

  .cover-card p {{
    margin: 0;
    color: #cbd5e1;
    font-size: 8.2pt;
    line-height: 1.4;
  }}

  .cover-footer {{
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    padding-top: 16px;
    display: flex;
    justify-content: space-between;
    font-size: 8.5pt;
    color: #64748b;
  }}

  /* Module Headings & Page Breaks */
  .module-divider {{
    page-break-before: always;
    height: 1px;
    margin-top: 8px;
  }}

  h1 {{
    font-size: 16pt;
    font-weight: 800;
    color: #0f172a;
    border-bottom: 2.5px solid #0284c7;
    padding-bottom: 6px;
    margin-top: 20px;
    margin-bottom: 12px;
  }}

  h2.module-header {{
    font-size: 13pt;
    font-weight: 800;
    color: #0369a1;
    background: #f0f9ff;
    border-left: 4px solid #0284c7;
    padding: 8px 12px;
    border-radius: 0 6px 6px 0;
    margin-top: 16px;
    margin-bottom: 12px;
  }}

  h3 {{
    font-size: 10.5pt;
    font-weight: 700;
    color: #1e293b;
    margin-top: 14px;
    margin-bottom: 6px;
    border-left: 3px solid #64748b;
    padding-left: 8px;
  }}

  h4 {{
    font-size: 9.5pt;
    font-weight: 700;
    color: #334155;
    margin-top: 10px;
    margin-bottom: 4px;
  }}

  p {{
    margin: 0 0 8px 0;
    text-align: justify;
  }}

  ul, ol {{
    margin: 4px 0 10px 0;
    padding-left: 20px;
  }}

  li {{
    margin-bottom: 4px;
    line-height: 1.45;
  }}

  /* Tables */
  table {{
    width: 100%;
    border-collapse: collapse;
    margin: 10px 0 14px 0;
    font-size: 8pt;
    page-break-inside: avoid;
  }}

  th, td {{
    border: 1px solid #cbd5e1;
    padding: 6px 8px;
    text-align: left;
    vertical-align: top;
  }}

  th {{
    background-color: #0f172a;
    color: #ffffff;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 7.5pt;
    letter-spacing: 0.5px;
  }}

  tr:nth-child(even) {{
    background-color: #f8fafc;
  }}

  /* Math and Formulas */
  .math-block {{
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-left: 3.5px solid #0284c7;
    padding: 8px 12px;
    margin: 8px 0;
    border-radius: 4px;
    font-family: "Courier New", Courier, monospace;
    font-size: 8.8pt;
    color: #0f172a;
    font-weight: 600;
    page-break-inside: avoid;
    overflow-x: auto;
  }}

  .math-inline {{
    font-family: "Courier New", Courier, monospace;
    font-size: 9pt;
    font-weight: 700;
    color: #0369a1;
    background: #f0f9ff;
    padding: 1px 4px;
    border-radius: 3px;
  }}

  /* Code Blocks */
  pre {{
    background: #0f172a;
    color: #e2e8f0;
    padding: 10px 12px;
    border-radius: 6px;
    font-family: "Cascadia Code", Consolas, "Courier New", monospace;
    font-size: 8pt;
    line-height: 1.4;
    overflow-x: auto;
    margin: 8px 0 12px 0;
    page-break-inside: avoid;
    border: 1px solid #1e293b;
  }}

  code {{
    font-family: Consolas, "Courier New", monospace;
    font-size: 8.5pt;
    color: #0969da;
    background: #f1f5f9;
    padding: 1px 4px;
    border-radius: 3px;
  }}

  pre code {{
    color: #f8fafc;
    background: transparent;
    padding: 0;
  }}

  /* Diagrams & Callouts */
  .diagram-card {{
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 10px 12px;
    margin: 10px 0;
    page-break-inside: avoid;
  }}

  .diagram-header {{
    font-size: 7.5pt;
    font-weight: 800;
    color: #0284c7;
    letter-spacing: 1px;
    margin-bottom: 6px;
  }}

  .diag-step {{
    font-family: monospace;
    font-size: 8.2pt;
    color: #334155;
    padding: 2px 0;
  }}

  .note-box {{
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    border-left: 4px solid #16a34a;
    padding: 8px 12px;
    margin: 8px 0;
    border-radius: 4px;
    font-size: 8.8pt;
    color: #14532d;
    page-break-inside: avoid;
  }}

  /* Print specific */
  @media print {{
    body {{
      color: #0f172a;
    }}
    .cover {{
      box-shadow: none;
    }}
  }}
</style>
</head>
<body>

<!-- Cover Page -->
<div class="cover">
  <div class="cover-top">
    <div class="cover-badge">Complete Master Curriculum &amp; Reference Guide</div>
    <div class="cover-title">Artificial Intelligence<br>Comprehensive Master Notes</div>
    <div class="cover-subtitle">
      A complete, publication-grade study guide covering classical search, logic, reasoning, machine learning, deep learning, transformers, generative AI, autonomous agents, and robotics.
    </div>
    
    <div class="cover-grid">
      <div class="cover-card">
        <h4>1. Classical Foundations</h4>
        <p>Intelligent agents, PEAS framework, Informed &amp; Uninformed search (BFS, DFS, A*), CSP, and Minimax with Alpha-Beta.</p>
      </div>
      <div class="cover-card">
        <h4>2. Knowledge &amp; Logic</h4>
        <p>Propositional &amp; First-Order Logic, Deductive/Inductive reasoning, automated planning (STRIPS/PDDL), Bayesian Nets, &amp; Fuzzy Logic.</p>
      </div>
      <div class="cover-card">
        <h4>3. Machine &amp; Deep Learning</h4>
        <p>Supervised/Unsupervised paradigms, Bellman equations, Q-Learning, DQN, CNNs, LSTMs, and Backpropagation mathematics.</p>
      </div>
      <div class="cover-card">
        <h4>4. Modern Frontier &amp; GenAI</h4>
        <p>Self-Attention, BERT vs GPT, Diffusion Models, GANs, RAG, Prompt Engineering, and Autonomous LLM Agents.</p>
      </div>
    </div>
  </div>

  <div class="cover-footer">
    <div><strong>Curriculum:</strong> GeeksforGeeks AI Roadmap</div>
    <div><strong>Format:</strong> High-Definition A4 Engineering Reference</div>
    <div><strong>Updated:</strong> 2026 Edition</div>
  </div>
</div>

<!-- Main Body -->
<div class="content-body">
{body_html}
</div>

</body>
</html>
"""

    with open(html_out, "w", encoding="utf-8") as f:
        f.write(full_html)
    print(f"Saved HTML to: {html_out}")

    # Render PDF using headless Chrome
    print("Rendering PDF with headless Chrome...")
    cmd = [
        chrome_path,
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_out}",
        f"file:///{html_out.replace(os.sep, '/')}"
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode == 0 and os.path.exists(pdf_out):
        print(f"Successfully generated PDF: {pdf_out}")
        print(f"File size: {os.path.getsize(pdf_out)} bytes ({os.path.getsize(pdf_out) / 1024:.1f} KB)")
    else:
        print("Error generating PDF:")
        print("STDOUT:", res.stdout)
        print("STDERR:", res.stderr)

if __name__ == "__main__":
    generate_pdf()

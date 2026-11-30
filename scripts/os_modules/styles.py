# Academic Stylesheet for GeeksforGeeks Operating Systems Notes

CSS_STYLES = """
  @page {
    size: A4;
    margin: 18mm 16mm 18mm 16mm;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  body {
    font-family: "Times New Roman", Times, Georgia, "Liberation Serif", serif;
    font-size: 10pt;
    line-height: 1.55;
    color: #111827;
    background: #ffffff;
    margin: 0;
    padding: 0;
  }

  /* Cover Page */
  .cover-page {
    height: 250mm;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    page-break-after: always;
    padding: 20mm 15mm;
  }

  .cover-title {
    font-size: 26pt;
    font-weight: 800;
    letter-spacing: 1.2px;
    margin-bottom: 24px;
    color: #0f172a;
    text-transform: uppercase;
  }

  .cover-subtitle {
    font-size: 11.5pt;
    font-style: italic;
    color: #334155;
    margin-bottom: 50px;
    max-width: 580px;
    line-height: 1.5;
  }

  .cover-standard {
    font-size: 10.5pt;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 120px;
  }

  .cover-affiliation {
    font-size: 9.5pt;
    color: #475569;
    letter-spacing: 0.5px;
  }

  /* Table of Contents */
  .toc-page {
    page-break-after: always;
    padding-top: 0mm;
  }

  .toc-title {
    font-size: 13.5pt;
    font-weight: 800;
    margin-bottom: 10px;
    color: #0f172a;
    text-transform: uppercase;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 4px;
  }

  .toc-item {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 2.5px;
    font-size: 8pt;
  }

  .toc-item-title {
    font-weight: 700;
    color: #0f172a;
  }

  .toc-dots {
    flex-grow: 1;
    border-bottom: 1px dotted #94a3b8;
    margin: 0 5px;
    height: 1px;
  }

  .toc-subitem {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1.8px;
    padding-left: 10px;
    font-size: 7.5pt;
    color: #334155;
  }

  /* Headings */
  .chapter-header {
    font-size: 12.5pt;
    font-weight: 800;
    text-transform: uppercase;
    color: #0f172a;
    margin-top: 22px;
    margin-bottom: 10px;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 3px;
    page-break-after: avoid;
  }

  .section-header {
    font-size: 10.5pt;
    font-weight: 700;
    color: #1e293b;
    margin-top: 16px;
    margin-bottom: 7px;
    page-break-after: avoid;
  }

  .subsection-header {
    font-size: 9.8pt;
    font-weight: 700;
    color: #334155;
    margin-top: 12px;
    margin-bottom: 5px;
    page-break-after: avoid;
  }

  p {
    margin: 0 0 7px 0;
    text-align: justify;
  }

  ul, ol {
    margin: 3px 0 8px 0;
    padding-left: 20px;
  }

  li {
    margin-bottom: 4px;
    line-height: 1.5;
  }

  /* Tables */
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 10px 0 14px 0;
    font-size: 8.2pt;
    page-break-inside: avoid;
  }

  th, td {
    border: 1px solid #cbd5e1;
    padding: 6px 9px;
    text-align: left;
    vertical-align: top;
  }

  th {
    background-color: #f1f5f9;
    color: #0f172a;
    font-weight: 700;
  }

  tr:nth-child(even) td {
    background-color: #f8fafc;
  }

  /* Code Blocks with comfortable line-spacing */
  .code-container {
    margin: 12px 0 10px 0;
    page-break-inside: avoid;
  }

  .code-title {
    background: #1e293b;
    color: #f8fafc;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 7.8pt;
    font-weight: 700;
    padding: 5px 10px;
    border-radius: 4px 4px 0 0;
    letter-spacing: 0.5px;
  }

  pre.code-block {
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-top: none;
    border-radius: 0 0 4px 4px;
    padding: 10px 12px;
    margin: 0;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 7.8pt;
    line-height: 1.7; /* Comfortable vertical spacing */
    color: #0f172a;
    overflow-x: auto;
    white-space: pre;
  }

  .output-box {
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    border-left: 3.5px solid #334155;
    border-radius: 4px;
    padding: 7px 10px;
    margin: 6px 0 8px 0;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 7.8pt;
    line-height: 1.55;
    color: #1e293b;
    page-break-inside: avoid;
  }

  .explanation-box {
    margin: 5px 0 12px 0;
    font-size: 9pt;
    line-height: 1.48;
    color: #1e293b;
  }

  /* Diagram Cards */
  .diagram-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 12px;
    margin: 12px 0 14px 0;
    page-break-inside: avoid;
  }

  .diagram-node {
    display: inline-block;
    padding: 6px 14px;
    border-radius: 5px;
    font-weight: 700;
    font-size: 8.5pt;
    text-align: center;
    margin: 3px;
  }

  .node-green {
    background: #dcfce7;
    border: 1.5px solid #22c55e;
    color: #15803d;
  }

  .node-blue {
    background: #e0f2fe;
    border: 1.5px solid #0284c7;
    color: #0369a1;
  }

  .node-amber {
    background: #fef3c7;
    border: 1.5px solid #f59e0b;
    color: #b45309;
  }

  .node-purple {
    background: #f3e8ff;
    border: 1.5px solid #a855f7;
    color: #7e22ce;
  }

  .diagram-arrow {
    font-size: 11pt;
    color: #64748b;
    margin: 3px 0;
  }

  .diagram-row {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    width: 100%;
    margin: 3px 0;
  }

  .diagram-caption {
    font-size: 8pt;
    font-style: italic;
    color: #64748b;
    margin-top: 6px;
  }

  .academic-note {
    background: #f8fafc;
    border-left: 3.5px solid #0284c7;
    border-top: 1px solid #e2e8f0;
    border-right: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;
    padding: 7px 10px;
    margin: 8px 0;
    font-size: 8.8pt;
    color: #1e293b;
    page-break-inside: avoid;
  }

  .academic-note strong {
    color: #0369a1;
  }

  .math-block {
    background: #f8fafc;
    border-left: 3.5px solid #0284c7;
    padding: 5px 10px;
    margin: 6px 0;
    font-weight: 700;
    color: #0369a1;
    font-size: 9pt;
  }

  /* Quiz Cards */
  .quiz-card {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    padding: 10px 12px;
    margin: 10px 0 12px 0;
    page-break-inside: avoid;
  }

  .quiz-header {
    font-weight: 700;
    font-size: 9.2pt;
    color: #0f172a;
    margin-bottom: 6px;
  }

  .quiz-options {
    margin: 4px 0 6px 0;
    padding-left: 18px;
    font-size: 8.5pt;
    color: #334155;
  }

  .quiz-options li {
    margin-bottom: 2.5px;
  }

  .quiz-badge {
    display: inline-block;
    background: #dcfce7;
    border: 1px solid #86efac;
    color: #166534;
    font-size: 7.8pt;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 3px;
    margin-bottom: 4px;
  }

  .quiz-explanation {
    background: #f8fafc;
    border-left: 3px solid #16a34a;
    padding: 5px 8px;
    font-size: 8.2pt;
    line-height: 1.45;
    color: #1e293b;
    margin-top: 4px;
  }

  .page-divider {
    page-break-before: always;
  }
"""

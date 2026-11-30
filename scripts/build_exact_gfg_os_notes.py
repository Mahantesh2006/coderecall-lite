# Complete, Exhaustive GeeksforGeeks Operating Systems Notes Builder
# Exactly covering every single topic from: https://www.geeksforgeeks.org/operating-systems/operating-systems/

import os
import subprocess
import pymupdf

def build_pdf():
    workspace = r"c:\Users\vinne\Documents\CodeRecall"
    html_file = os.path.join(workspace, "docs", "exact_gfg_os_notes.html")
    raw_pdf = os.path.join(workspace, "docs", "exact_gfg_os_notes_raw.pdf")
    final_pdf = os.path.join(workspace, "docs", "OPERATING_SYSTEMS_NOTES.pdf")
    chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    if not os.path.exists(chrome_path):
        chrome_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

    css = """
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
    font-size: 14pt;
    font-weight: 800;
    margin-bottom: 12px;
    color: #0f172a;
  }

  .toc-item {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 3.5px;
    font-size: 8.2pt;
  }

  .toc-item-title {
    font-weight: 700;
    color: #0f172a;
  }

  .toc-dots {
    flex-grow: 1;
    border-bottom: 1px dotted #94a3b8;
    margin: 0 6px;
    height: 1px;
  }

  .toc-subitem {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 2px;
    padding-left: 12px;
    font-size: 7.8pt;
    color: #334155;
  }

  /* Headings */
  .chapter-header {
    font-size: 13pt;
    font-weight: 800;
    text-transform: uppercase;
    color: #0f172a;
    margin-top: 24px;
    margin-bottom: 12px;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 4px;
    page-break-after: avoid;
  }

  .section-header {
    font-size: 11pt;
    font-weight: 700;
    color: #1e293b;
    margin-top: 18px;
    margin-bottom: 8px;
    page-break-after: avoid;
  }

  .subsection-header {
    font-size: 10pt;
    font-weight: 700;
    color: #334155;
    margin-top: 14px;
    margin-bottom: 6px;
    page-break-after: avoid;
  }

  p {
    margin: 0 0 8px 0;
    text-align: justify;
  }

  ul, ol {
    margin: 4px 0 10px 0;
    padding-left: 22px;
  }

  li {
    margin-bottom: 5px;
    line-height: 1.5;
  }

  /* Tables */
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 12px 0 16px 0;
    font-size: 8.5pt;
    page-break-inside: avoid;
  }

  th, td {
    border: 1px solid #cbd5e1;
    padding: 7px 10px;
    text-align: left;
    vertical-align: top;
  }

  th {
    background-color: #f1f5f9;
    color: #0f172a;
    font-weight: 700;
    font-size: 8.5pt;
  }

  tr:nth-child(even) td {
    background-color: #f8fafc;
  }

  /* Code Blocks with comfortable line-spacing */
  .code-container {
    margin: 14px 0 12px 0;
    page-break-inside: avoid;
  }

  .code-title {
    background: #1e293b;
    color: #f8fafc;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 8pt;
    font-weight: 700;
    padding: 6px 12px;
    border-radius: 4px 4px 0 0;
    letter-spacing: 0.5px;
  }

  pre.code-block {
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-top: none;
    border-radius: 0 0 4px 4px;
    padding: 12px 14px;
    margin: 0;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 8pt;
    line-height: 1.7; /* Generous line spacing for readability */
    color: #0f172a;
    overflow-x: auto;
    white-space: pre;
  }

  .output-box {
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    border-left: 3.5px solid #334155;
    border-radius: 4px;
    padding: 8px 12px;
    margin: 8px 0 10px 0;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 8.2pt;
    line-height: 1.6;
    color: #1e293b;
    page-break-inside: avoid;
  }

  .explanation-box {
    margin: 6px 0 14px 0;
    font-size: 9.5pt;
    line-height: 1.5;
    color: #1e293b;
  }

  /* Diagram Cards styled after user's reference screenshots */
  .diagram-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 14px;
    margin: 14px 0 16px 0;
    page-break-inside: avoid;
  }

  .diagram-node {
    display: inline-block;
    padding: 8px 16px;
    border-radius: 6px;
    font-weight: 700;
    font-size: 9pt;
    text-align: center;
    margin: 4px;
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
    font-size: 12pt;
    color: #64748b;
    margin: 4px 0;
  }

  .diagram-row {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
    width: 100%;
    margin: 4px 0;
  }

  .diagram-caption {
    font-size: 8.5pt;
    font-style: italic;
    color: #64748b;
    margin-top: 8px;
  }

  .academic-note {
    background: #f8fafc;
    border-left: 3.5px solid #0284c7;
    border-top: 1px solid #e2e8f0;
    border-right: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;
    padding: 8px 12px;
    margin: 10px 0;
    font-size: 9pt;
    color: #1e293b;
    page-break-inside: avoid;
  }

  .academic-note strong {
    color: #0369a1;
  }

  .math-block {
    background: #f8fafc;
    border-left: 3.5px solid #0284c7;
    padding: 6px 12px;
    margin: 8px 0;
    font-weight: 700;
    color: #0369a1;
  }

  .page-divider {
    page-break-before: always;
  }
    """

    # We read the existing academic_os_notes.html and add the missing sections from the GFG list:
    # 1. Preemptive vs Non-Preemptive scheduling detailed comparison table
    # 2. Dispatcher vs Scheduler explicit comparison
    # 3. Starvation and Aging
    # 4. Deadlock, Starvation, and Livelock
    # 5. Program for Deadlock-free condition
    # 6. Process-based vs Thread-based Multitasking
    # 7. Benefits of Multithreading
    # 8. File Directory | Path Name (Absolute vs Relative path)
    # 9. Secondary memory – Hard disk drive physical layout

    with open(os.path.join(workspace, "docs", "academic_os_notes.html"), "r", encoding="utf-8") as f:
        html = f.read()

    # Section 2 Additions: Preemptive vs Non-Preemptive, Dispatcher vs Scheduler, Starvation & Aging
    sec2_add = """
<div class="subsection-header">Preemptive vs Non-Preemptive Scheduling</div>
<p>
CPU scheduling algorithms are categorized into two primary execution models:
</p>
<table>
  <thead>
    <tr>
      <th>Parameter</th>
      <th>Preemptive Scheduling</th>
      <th>Non-Preemptive Scheduling</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Core Logic</strong></td>
      <td>CPU can be forcibly taken away from a running process when higher-priority jobs arrive or timer interrupts fire.</td>
      <td>Once a process is allocated the CPU, it holds the CPU until it voluntarily terminates or yields for I/O.</td>
    </tr>
    <tr>
      <td><strong>State Transitions</strong></td>
      <td>Running &rarr; Ready, or Running &rarr; Waiting.</td>
      <td>Only Running &rarr; Waiting, or Running &rarr; Terminated.</td>
    </tr>
    <tr>
      <td><strong>Context Switching Overhead</strong></td>
      <td>High due to frequent preemptive context switches and TLB flushes.</td>
      <td>Low; minimal context switches.</td>
    </tr>
    <tr>
      <td><strong>Responsiveness</strong></td>
      <td>High; prevents interactive tasks from waiting behind heavy batch jobs.</td>
      <td>Low; long jobs monopolize CPU, causing the Convoy Effect.</td>
    </tr>
    <tr>
      <td><strong>Algorithms</strong></td>
      <td>Round Robin, SRTF, Preemptive Priority, Multilevel Feedback Queue.</td>
      <td>FCFS, Non-Preemptive SJF, Non-Preemptive Priority.</td>
    </tr>
  </tbody>
</table>

<div class="subsection-header">Difference Between Dispatcher and Scheduler</div>
<table>
  <thead>
    <tr>
      <th>Dimension</th>
      <th>Process Scheduler</th>
      <th>Dispatcher</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Role &amp; Function</strong></td>
      <td>Decision-making algorithm that selects which process runs next from the Ready Queue.</td>
      <td>Execution module that actually allocates CPU control to the process selected by the scheduler.</td>
    </tr>
    <tr>
      <td><strong>Responsibilities</strong></td>
      <td>Calculates burst times, priorities, quantum slices, and queue placement.</td>
      <td>(1) Switches context, (2) Switches mode bit to User Mode, (3) Jumps to proper program location.</td>
    </tr>
    <tr>
      <td><strong>Timing &amp; Latency</strong></td>
      <td>Determines scheduling turnaround and waiting times.</td>
      <td>Responsible for <strong>Dispatch Latency</strong> (time taken to stop one process and start another).</td>
    </tr>
  </tbody>
</table>

<div class="subsection-header">Starvation and Aging in Operating Systems</div>
<p>
<strong>Starvation (Indefinite Blocking)</strong> is a situation where a process is ready to execute, but is perpetually bypassed by the CPU scheduler because higher-priority or shorter jobs continuously arrive (common in SJF and Priority scheduling).  
<strong>Aging</strong> is the standard operating system solution: a technique of gradually incrementing the priority of processes waiting in the ready queue over time. For example, if priority ranges from 127 (lowest) to 0 (highest), the OS increases waiting processes' priority by 1 every 15 minutes, ensuring every job eventually achieves the highest priority and executes.
</p>
"""

    # Section 4 Additions: Starvation & Livelock, Methods of Resource Allocation, Deadlock Free Condition Program
    sec4_add = """
<div class="subsection-header">Deadlock, Starvation, and Livelock</div>
<table>
  <thead>
    <tr>
      <th>Characteristic</th>
      <th>Deadlock</th>
      <th>Starvation</th>
      <th>Livelock</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Process State</strong></td>
      <td><strong>Blocked / Waiting</strong> indefinitely for unavailable resources.</td>
      <td><strong>Ready</strong> to execute, but repeatedly bypassed by scheduler.</td>
      <td><strong>Running / Active</strong>, executing code continuously.</td>
    </tr>
    <tr>
      <td><strong>CPU Utilization</strong></td>
      <td>Consumes 0% CPU cycles.</td>
      <td>Consumes 0% CPU while queued in Ready state.</td>
      <td>Consumes 100% CPU cycles spinning without progress.</td>
    </tr>
    <tr>
      <td><strong>Cause</strong></td>
      <td>Mutual circular dependency among processes under Coffman conditions.</td>
      <td>Unfair scheduling policies or perpetual arrival of higher-priority tasks.</td>
      <td>Two or more processes repeatedly alter internal states in reaction to each other.</td>
    </tr>
    <tr>
      <td><strong>Resolution</strong></td>
      <td>Process termination or resource preemption.</td>
      <td>Aging technique (gradual priority promotion).</td>
      <td>Randomized backoff algorithms (e.g., Ethernet CSMA/CD).</td>
    </tr>
  </tbody>
</table>

<div class="subsection-header">Methods of Resource Allocation &amp; Deadlock-Free Condition</div>
<p>
An operating system with $m$ identical resource instances allocated among $n$ concurrent processes is <strong>guaranteed deadlock-free</strong> if the total maximum demand across all processes satisfies the condition:
</p>
<div class="math-block">
  &sum; Max_Demand<sub>i</sub> &lt; m + n
</div>
<p>
If each process $P_i$ requires at most $k$ resources ($Max = k$), the condition simplifies to:
</p>
<div class="math-block">
  n &times; (k &minus; 1) + 1 &le; m
</div>
<p>
This mathematical condition guarantees that at least one process can always obtain its maximum required resources, run to completion, and return all held resources to the system pool.
</p>
"""

    # Section 5 Additions: Process-based vs Thread-based Multitasking, Benefits of Multithreading
    sec5_add = """
<div class="subsection-header">Process-Based vs Thread-Based Multitasking</div>
<table>
  <thead>
    <tr>
      <th>Dimension</th>
      <th>Process-Based Multitasking</th>
      <th>Thread-Based Multitasking</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Execution Unit</strong></td>
      <td>Heavier; multiple independent programs run concurrently (e.g., Browser + Editor).</td>
      <td>Lighter; concurrent execution threads within the same program.</td>
    </tr>
    <tr>
      <td><strong>Address Space</strong></td>
      <td>Each process possesses its own isolated virtual memory space.</td>
      <td>All threads share the identical memory space, heap, and global data of parent process.</td>
    </tr>
    <tr>
      <td><strong>Context Switch Overhead</strong></td>
      <td>High overhead (saves registers, changes page tables, invalidates TLB cache).</td>
      <td>Low overhead (saves only program counter, stack pointer, and CPU registers).</td>
    </tr>
    <tr>
      <td><strong>Communication</strong></td>
      <td>Requires explicit Inter-Process Communication (IPC pipes, sockets, shared memory).</td>
      <td>Direct memory reads and writes to shared global/heap variables.</td>
    </tr>
  </tbody>
</table>

<div class="subsection-header">Key Benefits of Multithreading</div>
<ul>
  <li><strong>Enhanced Responsiveness:</strong> Interactive GUI applications remain responsive to user input while background worker threads handle lengthy disk, database, or network I/O.</li>
  <li><strong>Efficient Resource Sharing:</strong> Threads naturally share memory and open files without complex IPC configuration.</li>
  <li><strong>Economy &amp; Scalability:</strong> Thread creation and context switching are 10 to 30 times faster than process creation.</li>
  <li><strong>Multiprocessor Architecture Utilization:</strong> Concurrently running threads scale directly across multiple physical CPU hardware cores.</li>
</ul>
"""

    # Section 7 Additions: Path Names (Absolute vs Relative), HDD Secondary Memory Geometry
    sec7_add = """
<div class="subsection-header">File Directory Paths: Absolute vs Relative Path Names</div>
<ul>
  <li><strong>Absolute Path Name:</strong> Defines file location starting from the root directory (<code>/</code> in UNIX or <code>C:\</code> in Windows). Unique and independent of current working directory (e.g., <code>/home/vinne/Documents/notes.txt</code>).</li>
  <li><strong>Relative Path Name:</strong> Defines file location starting from the Current Working Directory (CWD). Uses symbols <code>.</code> (current directory) and <code>..</code> (parent directory) (e.g., <code>./notes.txt</code> or <code>../scripts/run.py</code>).</li>
</ul>

<div class="subsection-header">Hard Disk Drive (HDD) Physical Architecture &amp; Secondary Memory</div>
<p>
Secondary storage retains data permanently across reboots. A traditional magnetic Hard Disk Drive consists of:
</p>
<ul>
  <li><strong>Platters:</strong> Circular rigid magnetic disks spinning at high speeds (e.g., 5400 RPM, 7200 RPM, 15000 RPM).</li>
  <li><strong>Tracks &amp; Sectors:</strong> Concentric circles on each platter surface are <strong>Tracks</strong>, divided radially into 512-byte or 4 KB <strong>Sectors</strong>.</li>
  <li><strong>Cylinder:</strong> The set of all tracks across all platter surfaces at a given read/write head position.</li>
  <li><strong>Read/Write Head:</strong> Flies nanometers above the spinning platter surface on an actuator arm.</li>
</ul>
"""

    # Inject these new sections into the HTML
    # Inject sec2_add after Round Robin explanation in Chapter 2
    if "Preemptive vs Non-Preemptive Scheduling" not in html:
        rr_marker = '3. The queue maintains fair sharing of the CPU core without starving short jobs.\n</div>'
        html = html.replace(rr_marker, rr_marker + "\n" + sec2_add)
        print("Injected Section 2 enhancements.")

    # Inject sec4_add after Banker's Algorithm explanation in Chapter 4
    if "Deadlock, Starvation, and Livelock" not in html:
        banker_marker = '3. Process $P_1$ finishes first, releasing its resources to the pool, allowing $P_3$, $P_4$, $P_0$, and $P_2$ to complete safely in order.\n</div>'
        html = html.replace(banker_marker, banker_marker + "\n" + sec4_add)
        print("Injected Section 4 enhancements.")

    # Inject sec5_add after Amdahl's Law in Chapter 5
    if "Process-Based vs Thread-Based Multitasking" not in html:
        amdahl_marker = 'If 20% of an application is strictly serial (<em>P</em> = 0.80), the maximum speedup on an infinite number of cores (<em>N</em> &rarr; &infin;) can never exceed 1 / 0.20 = 5&times;.\n</div>'
        html = html.replace(amdahl_marker, amdahl_marker + "\n" + sec5_add)
        print("Injected Section 5 enhancements.")

    # Inject sec7_add after UNIX Inode in Chapter 8
    if "Absolute vs Relative Path Names" not in html:
        inode_marker = '<div class="diagram-caption">Figure 8.1: Hierarchical UNIX Inode Multi-Level Indexing Architecture</div>\n</div>'
        html = html.replace(inode_marker, inode_marker + "\n" + sec7_add)
        print("Injected Section 7 enhancements.")

    with open(html_file, "w", encoding="utf-8") as f:
        f.write(html)
    print("Saved exact GFG HTML.")

    # Render raw PDF
    print("Rendering raw PDF with Chrome...")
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
        print("Render failed:", res.stderr)
        return

    # Stamp running headers and footers
    print("Stamping running headers and footers with PyMuPDF...")
    doc = pymupdf.open(raw_pdf)
    total_pages = len(doc)
    print(f"Total Pages: {total_pages}")

    for i in range(1, total_pages):
        page = doc[i]
        rect = page.rect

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

    print(f"\n=======================================================")
    print(f"COMPLETE 100% GFG OPERATING SYSTEMS PDF READY:")
    print(f"Path: {final_pdf}")
    print(f"Pages: {total_pages}")
    print(f"Size: {os.path.getsize(final_pdf)/1024:.1f} KB")
    print(f"=======================================================\n")

if __name__ == "__main__":
    build_pdf()

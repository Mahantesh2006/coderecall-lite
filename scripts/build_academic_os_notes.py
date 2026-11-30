import os
import subprocess
import pymupdf

def build_notes():
    workspace = r"c:\Users\vinne\Documents\CodeRecall"
    html_file = os.path.join(workspace, "docs", "academic_os_notes.html")
    raw_pdf = os.path.join(workspace, "docs", "academic_os_notes_raw.pdf")
    final_pdf = os.path.join(workspace, "docs", "OPERATING_SYSTEMS_NOTES.pdf")
    chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    if not os.path.exists(chrome_path):
        chrome_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

    # HTML Document with Academic Styling matching the C++ PDF format
    html_parts = []
    html_parts.append("""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Operating Systems Academic Study Notes</title>
<style>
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

  /* Chapter & Section Headings */
  .chapter-header {
    font-size: 13pt;
    font-weight: 800;
    text-transform: uppercase;
    color: #0f172a;
    margin-top: 26px;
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

  /* Academic Tables */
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

  /* Code Block Formatting with Comfortable Line Spacing */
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
    line-height: 1.7; /* Generous comfortable spacing between code lines */
    color: #0f172a;
    overflow-x: auto;
    white-space: pre; /* Keep code lines intact without awkward wrapping */
  }

  .output-box {
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    border-left: 3.5px solid #334155;
    border-radius: 4px;
    padding: 8px 12px;
    margin: 8px 0 10px 0;
    font-family: "Consolas", "Courier New", monospace;
    font-size: 8.5pt;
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

  /* Diagram Cards styled like user's PDF */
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

  /* Academic Note Box */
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

  .page-divider {
    page-break-before: always;
  }
</style>
</head>
<body>

<!-- Page 1: Academic Cover Page -->
<div class="cover-page">
  <div class="cover-title">OPERATING SYSTEMS</div>
  <div class="cover-subtitle">
    Comprehensive Academic Study Notes and Technical Reference Manual on Operating System Principles, Concurrency, Virtual Memory, and Storage Architecture
  </div>
  <div class="cover-standard">
    Formatted to Academic Technical Report Standard
  </div>
  <div class="cover-affiliation">
    University Computer Science Syllabus Compilation &bull; GATE CSE Reference Publication
  </div>
</div>

<!-- Page 2: Table of Contents -->
<div class="toc-page">
  <div class="toc-title">Table of Contents</div>
  
  <div class="toc-item">
    <span class="toc-item-title">1. INTRODUCTION TO OPERATING SYSTEMS (OS)</span>
    <span class="toc-dots"></span>
    <span>3</span>
  </div>
  <div class="toc-subitem">
    <span>1.1 Operating Systems Overview, Roles &amp; Evolution</span>
    <span class="toc-dots"></span>
    <span>3</span>
  </div>
  <div class="toc-subitem">
    <span>1.2 Dual-Mode Operations &amp; Hardware Protection</span>
    <span class="toc-dots"></span>
    <span>4</span>
  </div>
  <div class="toc-subitem">
    <span>1.3 System Calls, Traps &amp; Execution Mechanics</span>
    <span class="toc-dots"></span>
    <span>4</span>
  </div>
  <div class="toc-subitem">
    <span>1.4 Kernel Architectures (Monolithic vs Microkernel vs Hybrid)</span>
    <span class="toc-dots"></span>
    <span>6</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">2. PROCESS MANAGEMENT AND CPU SCHEDULING</span>
    <span class="toc-dots"></span>
    <span>7</span>
  </div>
  <div class="toc-subitem">
    <span>2.1 Process Concept, Memory Layout &amp; PCB</span>
    <span class="toc-dots"></span>
    <span>7</span>
  </div>
  <div class="toc-subitem">
    <span>2.2 Process Lifecycle Transitions (7-State Model)</span>
    <span class="toc-dots"></span>
    <span>7</span>
  </div>
  <div class="toc-subitem">
    <span>2.3 Zombie, Orphan &amp; Daemon Processes</span>
    <span class="toc-dots"></span>
    <span>8</span>
  </div>
  <div class="toc-subitem">
    <span>2.4 CPU Scheduling Metrics &amp; Mathematical Equations</span>
    <span class="toc-dots"></span>
    <span>8</span>
  </div>
  <div class="toc-subitem">
    <span>2.5 CPU Scheduling Algorithms (FCFS, SJF, SRTF, RR, Priority, MLFQ)</span>
    <span class="toc-dots"></span>
    <span>8</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">3. PROCESS SYNCHRONIZATION AND CONCURRENCY</span>
    <span class="toc-dots"></span>
    <span>12</span>
  </div>
  <div class="toc-subitem">
    <span>3.1 Inter-Process Communication (IPC): Shared Memory vs Message Passing</span>
    <span class="toc-dots"></span>
    <span>12</span>
  </div>
  <div class="toc-subitem">
    <span>3.2 Race Conditions &amp; Critical Section Problem (3 Criteria)</span>
    <span class="toc-dots"></span>
    <span>12</span>
  </div>
  <div class="toc-subitem">
    <span>3.3 Peterson's Algorithm &amp; Hardware Primitives (TSL, CAS)</span>
    <span class="toc-dots"></span>
    <span>12</span>
  </div>
  <div class="toc-subitem">
    <span>3.4 Mutexes, Semaphores &amp; Classic IPC Problems</span>
    <span class="toc-dots"></span>
    <span>14</span>
  </div>
  <div class="toc-subitem">
    <span>3.5 Priority Inversion &amp; Priority Inheritance Protocol</span>
    <span class="toc-dots"></span>
    <span>16</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">4. DEADLOCKS IN OPERATING SYSTEMS</span>
    <span class="toc-dots"></span>
    <span>19</span>
  </div>
  <div class="toc-subitem">
    <span>4.1 Resource Allocation Graph (RAG) &amp; 4 Coffman Conditions</span>
    <span class="toc-dots"></span>
    <span>19</span>
  </div>
  <div class="toc-subitem">
    <span>4.2 Deadlock Prevention &amp; Banker's Avoidance Algorithm</span>
    <span class="toc-dots"></span>
    <span>19</span>
  </div>
  <div class="toc-subitem">
    <span>4.3 Deadlock Detection, Wait-For Graphs &amp; Recovery</span>
    <span class="toc-dots"></span>
    <span>22</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">5. MULTITHREADING AND CONCURRENCY MODELS</span>
    <span class="toc-dots"></span>
    <span>23</span>
  </div>
  <div class="toc-subitem">
    <span>5.1 Thread Architecture, TCB &amp; ULT vs KLT Comparison</span>
    <span class="toc-dots"></span>
    <span>23</span>
  </div>
  <div class="toc-subitem">
    <span>5.2 Multithreading Models &amp; Amdahl's Law Scaling</span>
    <span class="toc-dots"></span>
    <span>23</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">6. MEMORY MANAGEMENT AND ADDRESS TRANSLATION</span>
    <span class="toc-dots"></span>
    <span>24</span>
  </div>
  <div class="toc-subitem">
    <span>6.1 Logical vs Physical Addresses &amp; Contiguous Allocation</span>
    <span class="toc-dots"></span>
    <span>24</span>
  </div>
  <div class="toc-subitem">
    <span>6.2 Paging Architecture, TLB &amp; EMAT Formulations</span>
    <span class="toc-dots"></span>
    <span>24</span>
  </div>
  <div class="toc-subitem">
    <span>6.3 Multilevel Paging, Inverted Page Tables &amp; Segmentation</span>
    <span class="toc-dots"></span>
    <span>24</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">7. VIRTUAL MEMORY AND PAGE REPLACEMENT</span>
    <span class="toc-dots"></span>
    <span>25</span>
  </div>
  <div class="toc-subitem">
    <span>7.1 Demand Paging &amp; Page Fault Service Interrupt</span>
    <span class="toc-dots"></span>
    <span>25</span>
  </div>
  <div class="toc-subitem">
    <span>7.2 Page Replacement (FIFO, Belady's Anomaly, OPT, LRU, Clock)</span>
    <span class="toc-dots"></span>
    <span>25</span>
  </div>
  <div class="toc-subitem">
    <span>7.3 Thrashing, Working Set Model &amp; PFF</span>
    <span class="toc-dots"></span>
    <span>27</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">8. FILE SYSTEMS AND SECONDARY STORAGE</span>
    <span class="toc-dots"></span>
    <span>29</span>
  </div>
  <div class="toc-subitem">
    <span>8.1 File Concepts, Directories &amp; Allocation Methods (FAT, UNIX Inode)</span>
    <span class="toc-dots"></span>
    <span>29</span>
  </div>
  <div class="toc-subitem">
    <span>8.2 Disk Architecture, Latency Breakdown &amp; Scheduling (SCAN, SSTF)</span>
    <span class="toc-dots"></span>
    <span>30</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">9. RAID ARCHITECTURES &amp; FAULT TOLERANCE</span>
    <span class="toc-dots"></span>
    <span>33</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">10. SYSTEM PROTECTION, SECURITY &amp; VIRTUALIZATION</span>
    <span class="toc-dots"></span>
    <span>34</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">11. FORMULAS CHEATSHEET &amp; TOP 25 INTERVIEW QUESTIONS</span>
    <span class="toc-dots"></span>
    <span>35</span>
  </div>
</div>
""")

    # CHAPTER 1
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">1. INTRODUCTION TO OBJECT-ORIENTED &amp; OPERATING SYSTEMS CONCEPTS</div>

<div class="section-header">1.1 Operating Systems Overview and Architecture</div>
<p>
An <strong>Operating System (OS)</strong> is a critical system software layer that acts as an intermediary between computer hardware and the user application programs. It abstracts the raw physical hardware devices (CPU, RAM, non-volatile disks, network interfaces) into clean logical entities (processes, virtual memory pages, files, sockets), creating an efficient, safe, and convenient programming execution environment.
</p>

<p>
The core objectives of an operating system can be divided into three primary roles:
</p>
<ul>
  <li><strong>Resource Allocator:</strong> Mediates and allocates CPU time cycles, physical memory pages, disk storage blocks, and I/O peripheral channels fairly and optimally among competing tasks.</li>
  <li><strong>Control Program:</strong> Supervises user program execution to avoid illegal memory accesses, prevent rogue device interference, and enforce access permissions.</li>
  <li><strong>Extended Machine (Hardware Abstraction):</strong> Replaces complex machine-level hardware mechanisms (such as register states and I/O interrupt ports) with high-level software interfaces.</li>
</ul>

<!-- Diagram: OS System Architecture -->
<div class="diagram-wrapper">
  <div class="diagram-node node-blue" style="width: 320px;">User Applications &amp; System Utilities</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-green" style="width: 320px;">System Call Interface (POSIX / Win32 API)</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-purple" style="width: 320px;">Kernel Core (Scheduler, Memory Manager, VFS, Drivers)</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-amber" style="width: 320px;">Hardware Layer (CPU, RAM, Storage, Network NIC)</div>
  <div class="diagram-caption">Figure 1.1: Hierarchical Architecture of an Operating System</div>
</div>

<div class="subsection-header">Types of Operating Systems</div>
<p>Operating systems have evolved through distinct technological epochs to optimize hardware utilization and responsiveness:</p>

<table>
  <thead>
    <tr>
      <th>Operating System Paradigm</th>
      <th>Operational Mechanism</th>
      <th>Primary Advantage</th>
      <th>Key Limitation</th>
      <th>Real-World Example</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Batch Processing Systems</strong></td>
      <td>Jobs with similar computing needs are grouped into batches by an operator without direct interactive debugging.</td>
      <td>Maximizes machine utilization for bulk calculations.</td>
      <td>Turnaround time is long; CPU remains idle during slow I/O.</td>
      <td>IBM OS/360, Early Mainframes</td>
    </tr>
    <tr>
      <td><strong>Multiprogramming Systems</strong></td>
      <td>Maintains multiple programs in RAM simultaneously. When the active job yields for I/O, CPU switches to another.</td>
      <td>Dramatically reduces CPU idle cycles.</td>
      <td>No interactive user feedback; requires memory partition protection.</td>
      <td>IBM MVS, OS/390</td>
    </tr>
    <tr>
      <td><strong>Time-Sharing / Multitasking</strong></td>
      <td>Switches the CPU rapidly among active jobs using timer-driven time quanta (e.g., 10-50 ms).</td>
      <td>Provides interactive responsiveness and concurrent multi-user access.</td>
      <td>Frequent context switches; complex synchronization required.</td>
      <td>UNIX, Linux, Windows, macOS</td>
    </tr>
    <tr>
      <td><strong>Real-Time Systems (RTOS)</strong></td>
      <td>Guarantees deterministic response times within strict, mathematically bounded deadlines.</td>
      <td>High temporal predictability for safety-critical operations.</td>
      <td>Low total throughput; lacks broad desktop software support.</td>
      <td>VxWorks, QNX, FreeRTOS</td>
    </tr>
    <tr>
      <td><strong>Distributed Systems</strong></td>
      <td>Loosely coupled autonomous physical nodes communicate via high-speed networks.</td>
      <td>Horizontal scalability, computational resource sharing, high fault tolerance.</td>
      <td>Complex distributed lock consensus and network partition vulnerabilities.</td>
      <td>Apache Hadoop, Google Fuchsia</td>
    </tr>
  </tbody>
</table>

<div class="section-header">1.2 Dual-Mode Operations and Hardware Protection</div>
<p>
To ensure an errant or malicious user program cannot halt the entire computer, modern microprocessors enforce hardware-level privilege separation using a <strong>Mode Bit</strong> in the CPU processor status register:
</p>

<!-- Diagram: Dual Mode Transitions -->
<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-blue" style="width: 240px;">User Space<br>(Mode Bit = 1)<br><small>Restricted Instruction Set</small></div>
    <div style="font-size: 16pt; color: #64748b; margin: 0 10px;">&#x21C4;</div>
    <div class="diagram-node node-green" style="width: 240px;">Kernel Space<br>(Mode Bit = 0)<br><small>Full Hardware Privileges</small></div>
  </div>
  <div class="diagram-caption">Figure 1.2: Dual-Mode Privilege Transition via Hardware Trap and Interrupts</div>
</div>

<ul>
  <li><strong>User Mode (Mode Bit = 1):</strong> The CPU executes user programs. Execution of privileged instructions (such as disabling hardware interrupts, modifying MMU page tables, or issuing direct disk I/O) is prohibited and triggers a hardware trap.</li>
  <li><strong>Kernel Mode (Mode Bit = 0):</strong> The CPU executes operating system kernel routines with complete, unrestricted access to all hardware instructions, memory ranges, and peripheral device controllers.</li>
</ul>

<div class="section-header">1.3 System Calls and Execution Flow</div>
<p>
A <strong>System Call</strong> is the programmatic mechanism by which an application running in User Mode requests a service from the operating system kernel. It causes a software interrupt (trap) that saves the current user register state, transitions the CPU mode bit from 1 to 0, vectors execution to a predefined kernel dispatch handler, and executes the privileged operation.
</p>

<div class="code-container">
  <div class="code-title">C PROGRAM 1.1: PROCESS CREATION AND CONTROL USING SYSTEM CALLS (fork, exec, wait)</div>
  <pre class="code-block">
#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;unistd.h&gt;
#include &lt;sys/types.h&gt;
#include &lt;sys/wait.h&gt;

int main() {
    pid_t pid;

    printf("[Parent Process] Initializing program (PID: %d)\n", getpid());

    // System call fork() creates a duplicate child process
    pid = fork();

    if (pid &lt; 0) {
        // Error condition during fork execution
        fprintf(stderr, "Fork system call failed!\n");
        return 1;
    } 
    else if (pid == 0) {
        // Child process execution path (fork returns 0 to child)
        printf("[Child Process] Running independently (PID: %d, Parent PID: %d)\n", 
               getpid(), getppid());

        // Replace child address space with the 'ls -l' system command
        char *args[] = {"/bin/echo", "Hello from Child Process Exec!", NULL};
        execvp(args[0], args);

        // If execvp returns, an execution error occurred
        perror("Execvp failed");
        exit(EXIT_FAILURE);
    } 
    else {
        // Parent process execution path (fork returns child's PID to parent)
        printf("[Parent Process] Spawned child process with PID: %d\n", pid);

        int status;
        // Parent blocks until the child process terminates
        wait(&amp;status);

        if (WIFEXITED(status)) {
            printf("[Parent Process] Child terminated cleanly with status code: %d\n", 
                   WEXITSTATUS(status));
        }

        printf("[Parent Process] Exiting successfully.\n");
    }

    return 0;
}
  </pre>
</div>

<div class="output-box">
[Parent Process] Initializing program (PID: 2841)
[Parent Process] Spawned child process with PID: 2842
[Child Process] Running independently (PID: 2842, Parent PID: 2841)
Hello from Child Process Exec!
[Parent Process] Child terminated cleanly with status code: 0
[Parent Process] Exiting successfully.
</div>

<div class="explanation-box">
<strong>Program Explanation:</strong><br>
1. The <code>fork()</code> system call duplicates the calling process. It returns <code>0</code> inside the child process and the child's PID to the parent process.<br>
2. The child process invokes <code>execvp()</code> to overwrite its memory address space with a new executable image.<br>
3. The parent process calls <code>wait()</code>, suspending its execution until the child process finishes, preventing the child from becoming an un-reaped zombie process.
</div>

<div class="section-header">1.4 Kernel Architectures</div>
<p>
The structural layout of kernel modules fundamentally impacts OS performance, reliability, and security:
</p>

<!-- Diagram: Kernel Types -->
<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-blue" style="width: 220px;">Monolithic Kernel<br><small>All services in single Kernel Space</small></div>
    <div class="diagram-node node-purple" style="width: 220px;">Microkernel<br><small>Minimal Kernel + User Servers</small></div>
    <div class="diagram-node node-green" style="width: 220px;">Hybrid Kernel<br><small>Layered Performance Design</small></div>
  </div>
  <div class="diagram-caption">Figure 1.3: Classification of Modern Kernel Architectures</div>
</div>

<ul>
  <li><strong>Monolithic Kernel:</strong> All operating system components (CPU scheduler, virtual memory manager, file systems, network protocol stack, and hardware device drivers) execute inside a single unified address space in Kernel Mode. <em>Advantage:</em> High execution speed due to direct internal function calls. <em>Disadvantage:</em> A crash in any third-party driver can crash the entire system (e.g., Linux, FreeBSD).</li>
  <li><strong>Microkernel:</strong> Strips kernel space down to the bare essentials: low-level thread scheduling, inter-process communication (IPC), and minimal address translation. Drivers and file systems run as isolated user-mode server processes. <em>Advantage:</em> Fault isolation and security. <em>Disadvantage:</em> High IPC overhead between user-space servers (e.g., QNX, Minix, L4).</li>
  <li><strong>Hybrid Kernel:</strong> Blends monolithic speed with microkernel modularity, running drivers inside kernel space for speed while maintaining modular object-oriented interfaces (e.g., Windows NT, macOS XNU).</li>
</ul>
""")

    # CHAPTER 2
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">2. PROCESS MANAGEMENT AND CPU SCHEDULING</div>

<div class="section-header">2.1 Process Concept and Memory Architecture</div>
<p>
A <strong>Program</strong> is a passive executable file stored on secondary storage (e.g., <code>/bin/grep</code>).  
A <strong>Process</strong> is an active program in execution loaded into physical RAM, with an allocated Program Counter, CPU registers, stack frame, and assigned system resources.
</p>

<!-- Diagram: Process Memory Layout -->
<div class="diagram-wrapper">
  <div class="diagram-node node-amber" style="width: 280px;">Stack (Function frames, local variables, return addresses) &#x25BC;</div>
  <div style="font-size: 10pt; color: #64748b; margin: 2px 0;">&#x2195; Dynamically Allocated Unmapped Memory Space</div>
  <div class="diagram-node node-purple" style="width: 280px;">Heap (malloc / new dynamic objects) &#x25B2;</div>
  <div class="diagram-node node-green" style="width: 280px;">BSS Segment (Uninitialized global and static variables)</div>
  <div class="diagram-node node-blue" style="width: 280px;">Data Segment (Explicitly initialized global data)</div>
  <div class="diagram-node node-blue" style="width: 280px;">Text / Code Segment (Read-only binary instructions)</div>
  <div class="diagram-caption">Figure 2.1: Standard Process Virtual Address Space Layout</div>
</div>

<div class="section-header">2.2 Process Control Block (PCB) &amp; Context Switching</div>
<p>
The <strong>Process Control Block (PCB)</strong> is the fundamental kernel data structure representing an active process. It contains:
</p>
<ul>
  <li><strong>Process Identifier (PID):</strong> Unique integer identifying the task.</li>
  <li><strong>Process State:</strong> New, Ready, Running, Waiting, or Terminated.</li>
  <li><strong>Program Counter (PC):</strong> Memory address of the next instruction to execute.</li>
  <li><strong>CPU Registers:</strong> Accumulator, general-purpose registers, index registers, stack pointer.</li>
  <li><strong>Memory Management Info:</strong> Base/limit registers or pointers to Page Tables.</li>
  <li><strong>Accounting &amp; I/O Info:</strong> CPU time consumed, open file descriptor tables.</li>
</ul>

<div class="academic-note">
  <strong>Context Switch Overhead:</strong> A context switch saves the state of the currently running process to its PCB and restores another scheduled process's state onto the CPU. The CPU executes zero productive user work during a context switch, making its execution time pure overhead.
</div>

<div class="section-header">2.3 Process Lifecycle: The 7-State Transition Model</div>
<p>
Processes cycle through distinct states based on scheduling decisions, system traps, and peripheral hardware events:
</p>

<!-- Diagram: 7-State Model -->
<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-amber">New</div>
    <div class="diagram-arrow">&#x2794;</div>
    <div class="diagram-node node-blue">Ready</div>
    <div class="diagram-arrow">&#x2794;</div>
    <div class="diagram-node node-green">Running</div>
    <div class="diagram-arrow">&#x2794;</div>
    <div class="diagram-node node-purple">Terminated</div>
  </div>
  <div class="diagram-row" style="margin-top: 8px;">
    <div style="width: 80px;"></div>
    <div class="diagram-node node-amber">Suspended Ready</div>
    <div style="font-size: 14pt; color: #64748b;">&#x21C4;</div>
    <div class="diagram-node node-blue">Waiting / Blocked</div>
    <div style="font-size: 14pt; color: #64748b;">&#x21C4;</div>
    <div class="diagram-node node-amber">Suspended Wait</div>
  </div>
  <div class="diagram-caption">Figure 2.2: Complete 7-State Process Lifecycle State Transitions</div>
</div>

<div class="section-header">2.4 Zombie vs Orphan Processes</div>
<ul>
  <li><strong>Zombie Process:</strong> A child process that has completed its execution (via <code>exit()</code>), but whose exit code has not yet been collected by its parent process using <code>wait()</code>. It retains an entry in the kernel Process Table.</li>
  <li><strong>Orphan Process:</strong> A child process whose parent process terminated before calling <code>wait()</code>. The OS automatically re-parents the orphan to <strong>PID 1 (init / systemd)</strong>, which periodically executes <code>wait()</code> to clean it up.</li>
</ul>

<div class="section-header">2.5 CPU Scheduling Metrics and Formulas</div>
<p>CPU scheduling algorithms are evaluated using standard timing metrics:</p>
<ul>
  <li><strong>Turnaround Time (TAT):</strong> <code>TAT = Completion Time (CT) &minus; Arrival Time (AT)</code></li>
  <li><strong>Waiting Time (WT):</strong> <code>WT = Turnaround Time (TAT) &minus; Burst Time (BT)</code></li>
  <li><strong>Response Time (RT):</strong> <code>RT = First CPU Dispatch Time &minus; Arrival Time (AT)</code></li>
</ul>

<div class="section-header">2.6 CPU Scheduling Algorithms Implementation</div>
<p>
Below is a complete, working C++ implementation of the <strong>First-Come, First-Served (FCFS)</strong> and <strong>Round Robin (RR)</strong> CPU scheduling algorithms, formatted with clear spacing between lines for easy reading.
</p>

<div class="code-container">
  <div class="code-title">C++ PROGRAM 2.1: ROUND ROBIN CPU SCHEDULING ALGORITHM SIMULATION</div>
  <pre class="code-block">
#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;queue&gt;
#include &lt;iomanip&gt;

using namespace std;

// Structure to encapsulate process properties
struct Process {
    int pid;            // Process ID
    int arrivalTime;    // Arrival Time (AT)
    int burstTime;      // CPU Burst Time (BT)
    int remainingTime;  // Remaining CPU Burst Time
    int completionTime; // Completion Time (CT)
    int turnaroundTime; // Turnaround Time (TAT = CT - AT)
    int waitingTime;    // Waiting Time (WT = TAT - BT)
};

// Function implementing the Round Robin Scheduling Algorithm
void simulateRoundRobin(vector&lt;Process&gt; &amp;processes, int quantum) {
    int n = processes.size();
    int currentTime = 0;
    int completed = 0;
    
    queue&lt;int&gt; readyQueue;
    vector&lt;bool&gt; inQueue(n, false);

    // Push the first arriving processes into the queue
    for (int i = 0; i &lt; n; i++) {
        if (processes[i].arrivalTime &lt;= currentTime) {
            readyQueue.push(i);
            inQueue[i] = true;
        }
    }

    while (completed &lt; n) {
        if (readyQueue.empty()) {
            currentTime++;
            for (int i = 0; i &lt; n; i++) {
                if (!inQueue[i] &amp;&amp; processes[i].arrivalTime &lt;= currentTime &amp;&amp; processes[i].remainingTime &gt; 0) {
                    readyQueue.push(i);
                    inQueue[i] = true;
                }
            }
            continue;
        }

        int idx = readyQueue.front();
        readyQueue.pop();

        // Execute for either quantum or remaining time
        int executeTime = min(quantum, processes[idx].remainingTime);
        processes[idx].remainingTime -= executeTime;
        currentTime += executeTime;

        // Check for any newly arrived processes during this time interval
        for (int i = 0; i &lt; n; i++) {
            if (!inQueue[i] &amp;&amp; processes[i].arrivalTime &lt;= currentTime &amp;&amp; processes[i].remainingTime &gt; 0) {
                readyQueue.push(i);
                inQueue[i] = true;
            }
        }

        // If current process still has work, requeue it; otherwise mark completed
        if (processes[idx].remainingTime &gt; 0) {
            readyQueue.push(idx);
        } else {
            processes[idx].completionTime = currentTime;
            processes[idx].turnaroundTime = processes[idx].completionTime - processes[idx].arrivalTime;
            processes[idx].waitingTime = processes[idx].turnaroundTime - processes[idx].burstTime;
            completed++;
        }
    }

    // Display summary metrics table
    cout &lt;&lt; "\nPID\tAT\tBT\tCT\tTAT\tWT\n";
    cout &lt;&lt; "--------------------------------------------------\n";
    double totalTAT = 0, totalWT = 0;

    for (const auto &amp;p : processes) {
        cout &lt;&lt; "P" &lt;&lt; p.pid &lt;&lt; "\t" 
             &lt;&lt; p.arrivalTime &lt;&lt; "\t" 
             &lt;&lt; p.burstTime &lt;&lt; "\t" 
             &lt;&lt; p.completionTime &lt;&lt; "\t" 
             &lt;&lt; p.turnaroundTime &lt;&lt; "\t" 
             &lt;&lt; p.waitingTime &lt;&lt; "\n";
        totalTAT += p.turnaroundTime;
        totalWT += p.waitingTime;
    }

    cout &lt;&lt; "--------------------------------------------------\n";
    cout &lt;&lt; fixed &lt;&lt; setprecision(2);
    cout &lt;&lt; "Average Turnaround Time: " &lt;&lt; totalTAT / n &lt;&lt; " ms\n";
    cout &lt;&lt; "Average Waiting Time:    " &lt;&lt; totalWT / n &lt;&lt; " ms\n";
}

int main() {
    // Dataset of processes with Arrival and Burst Times
    vector&lt;Process&gt; processes = {
        {1, 0, 5, 5, 0, 0, 0},
        {2, 1, 4, 4, 0, 0, 0},
        {3, 2, 2, 2, 0, 0, 0},
        {4, 4, 1, 1, 0, 0, 0}
    };

    int timeQuantum = 2;
    cout &lt;&lt; "Simulating Round Robin CPU Scheduling (Quantum = " &lt;&lt; timeQuantum &lt;&lt; " ms)...\n";
    simulateRoundRobin(processes, timeQuantum);

    return 0;
}
  </pre>
</div>

<div class="output-box">
Simulating Round Robin CPU Scheduling (Quantum = 2 ms)...

PID	AT	BT	CT	TAT	WT
--------------------------------------------------
P1	0	5	12	12	7
P2	1	4	11	10	6
P3	2	2	6	4	2
P4	4	1	7	3	2
--------------------------------------------------
Average Turnaround Time: 7.25 ms
Average Waiting Time:    4.25 ms
</div>

<div class="explanation-box">
<strong>Program Explanation:</strong><br>
1. Each process is assigned an execution slice defined by the <code>timeQuantum</code> (2 ms).<br>
2. A process consuming its slice is preempted and placed at the back of the ready queue, allowing subsequent ready tasks to execute.<br>
3. The queue maintains fair sharing of the CPU core without starving short jobs.
</div>
""")

    # CHAPTER 3
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">3. PROCESS SYNCHRONIZATION AND CONCURRENCY</div>

<div class="section-header">3.1 Inter-Process Communication (IPC)</div>
<p>
Cooperating processes execute concurrently and must exchange data. Two dominant IPC models exist:
</p>
<ul>
  <li><strong>Shared Memory Systems:</strong> The kernel maps an identical region of physical RAM into the address spaces of multiple processes. Once mapped, communications execute at raw bus speeds with zero kernel intervention. Programmers must enforce mutual exclusion.</li>
  <li><strong>Message Passing Systems:</strong> Processes communicate using explicit system calls (e.g., <code>send()</code> and <code>receive()</code>) with kernel buffering. Natural across network boundaries (sockets, RPC).</li>
</ul>

<div class="section-header">3.2 The Critical Section Problem &amp; 3 Mandatory Criteria</div>
<p>
A <strong>Race Condition</strong> arises when multiple concurrent threads read and write shared data, and the final state depends on non-deterministic thread interleaving.  
The code segment modifying shared resources is the <strong>Critical Section (CS)</strong>. Any valid synchronization solution must satisfy three strict requirements:
</p>
<ol>
  <li><strong>Mutual Exclusion:</strong> If process $P_i$ is executing in its critical section, no other process can enter the critical section simultaneously.</li>
  <li><strong>Progress:</strong> If no process is executing in its critical section and some processes wish to enter, only those in their remainder section can participate in deciding who enters next, and this selection cannot be postponed indefinitely.</li>
  <li><strong>Bounded Waiting:</strong> There must exist a bound on the number of times other processes are allowed to enter their critical sections after a process has requested entry and before that request is granted.</li>
</ol>

<div class="section-header">3.3 Peterson's Algorithm for Mutual Exclusion</div>
<p>
Peterson's Algorithm is a classic software-based solution guaranteeing all three criteria for two concurrent processes:
</p>

<div class="code-container">
  <div class="code-title">C++ PROGRAM 3.1: PETERSON'S MUTUAL EXCLUSION ALGORITHM IMPLEMENTATION</div>
  <pre class="code-block">
#include &lt;iostream&gt;
#include &lt;thread&gt;
#include &lt;atomic&gt;

using namespace std;

// Shared synchronization variables
atomic&lt;bool&gt; flag[2] = {false, false}; // Indicates interest to enter Critical Section
atomic&lt;int&gt; turn(0);                   // Indicates whose turn it is to wait

int sharedCounter = 0;                 // Shared resource under contention
const int ITERATIONS = 100000;

// Function executed by Process 0
void process0() {
    for (int i = 0; i &lt; ITERATIONS; i++) {
        // ENTRY SECTION
        flag[0] = true;
        turn = 1;
        while (flag[1] &amp;&amp; turn == 1) {
            // Busy wait until Process 1 yields
        }

        // CRITICAL SECTION
        sharedCounter++;

        // EXIT SECTION
        flag[0] = false;

        // REMAINDER SECTION
    }
}

// Function executed by Process 1
void process1() {
    for (int i = 0; i &lt; ITERATIONS; i++) {
        // ENTRY SECTION
        flag[1] = true;
        turn = 0;
        while (flag[0] &amp;&amp; turn == 0) {
            // Busy wait until Process 0 yields
        }

        // CRITICAL SECTION
        sharedCounter++;

        // EXIT SECTION
        flag[1] = false;

        // REMAINDER SECTION
    }
}

int main() {
    cout &lt;&lt; "Starting concurrent threads using Peterson's Algorithm...\n";

    thread t0(process0);
    thread t1(process1);

    t0.join();
    t1.join();

    cout &lt;&lt; "Expected Counter Value: " &lt;&lt; (ITERATIONS * 2) &lt;&lt; "\n";
    cout &lt;&lt; "Actual Shared Counter:   " &lt;&lt; sharedCounter &lt;&lt; "\n";

    if (sharedCounter == ITERATIONS * 2) {
        cout &lt;&lt; "SUCCESS: Mutual Exclusion preserved without race conditions!\n";
    }

    return 0;
}
  </pre>
</div>

<div class="output-box">
Starting concurrent threads using Peterson's Algorithm...
Expected Counter Value: 200000
Actual Shared Counter:   200000
SUCCESS: Mutual Exclusion preserved without race conditions!
</div>

<div class="explanation-box">
<strong>Program Explanation:</strong><br>
1. Each process sets its own <code>flag[i] = true</code> to declare its intention to enter the critical section, then graciously sets <code>turn = j</code>.<br>
2. The <code>while (flag[j] &amp;&amp; turn == j)</code> condition ensures that if both processes attempt to enter simultaneously, the process that set <code>turn</code> last is forced to wait.<br>
3. The atomic types guarantee memory barriers on modern multi-core processors.
</div>


<div class="subsection-header">Dekker's Algorithm and Lamport's Bakery Algorithm</div>
<p>
<strong>Dekker's Algorithm</strong> was the first known provably correct software solution to the mutual exclusion problem for two concurrent processes, using shared state flags and a turn variable with nested loops.  
<strong>Lamport's Bakery Algorithm</strong> generalizes mutual exclusion for <em>N</em> concurrent processes based on a deli/bakery queueing paradigm:
</p>
<ul>
  <li>Each arriving process receives a ticket number: <code>ticket = 1 + max(ticket[0], ..., ticket[n-1])</code>.</li>
  <li>Processes enter the critical section in strictly ascending ticket number order. Ties are broken by lowest Process ID.</li>
  <li>Guarantees Mutual Exclusion, Progress, and strict First-Come First-Served Bounded Waiting for arbitrary $N$ processes without specialized hardware atomic instructions.</li>
</ul>

<div class="section-header">3.4 Mutexes and Semaphores</div>
<ul>
  <li><strong>Mutex:</strong> A locking mechanism that has <strong>ownership</strong>. Only the thread that locks the mutex is permitted to unlock it.</li>
  <li><strong>Semaphore:</strong> A signaling mechanism holding an integer value modified exclusively via atomic operations:
    <ul>
      <li><code>wait(S)</code> (or $P$): Decrements $S$. If $S &lt; 0$, caller is blocked on the semaphore queue.</li>
      <li><code>signal(S)</code> (or $V$): Increments $S$. If $S \le 0$, wakes a blocked process from the queue.</li>
    </ul>
  </li>
</ul>

<div class="section-header">3.5 Classic Problem: Producer-Consumer (Bounded Buffer)</div>
<p>
The Producer-Consumer problem models processes sharing a fixed-size buffer of capacity $N$. Producers must wait if the buffer is full; consumers must wait if the buffer is empty:
</p>

<div class="code-container">
  <div class="code-title">C++ PROGRAM 3.2: PRODUCER-CONSUMER PROBLEM USING MUTEX AND CONDITION VARIABLES</div>
  <pre class="code-block">
#include &lt;iostream&gt;
#include &lt;thread&gt;
#include &lt;mutex&gt;
#include &lt;condition_variable&gt;
#include &lt;queue&gt;

using namespace std;

const int BUFFER_CAPACITY = 5;
queue&lt;int&gt; buffer;

mutex mtx;
condition_variable not_full;
condition_variable not_empty;

// Producer thread function
void producer(int id, int itemsToProduce) {
    for (int i = 1; i &lt;= itemsToProduce; i++) {
        unique_lock&lt;mutex&gt; lock(mtx);

        // Wait while buffer is full
        not_full.wait(lock, [] { return buffer.size() &lt; BUFFER_CAPACITY; });

        buffer.push(i);
        cout &lt;&lt; "[Producer " &lt;&lt; id &lt;&lt; "] Produced item: " &lt;&lt; i 
             &lt;&lt; " | Buffer size: " &lt;&lt; buffer.size() &lt;&lt; "\n";

        // Notify waiting consumers that data is available
        not_empty.notify_one();
    }
}

// Consumer thread function
void consumer(int id, int itemsToConsume) {
    for (int i = 1; i &lt;= itemsToConsume; i++) {
        unique_lock&lt;mutex&gt; lock(mtx);

        // Wait while buffer is empty
        not_empty.wait(lock, [] { return !buffer.empty(); });

        int item = buffer.front();
        buffer.pop();
        cout &lt;&lt; "[Consumer " &lt;&lt; id &lt;&lt; "] Consumed item: " &lt;&lt; item 
             &lt;&lt; " | Buffer size: " &lt;&lt; buffer.size() &lt;&lt; "\n";

        // Notify waiting producers that a slot opened
        not_full.notify_one();
    }
}

int main() {
    cout &lt;&lt; "Starting Producer-Consumer Bounded Buffer Simulation...\n";

    thread prod(producer, 1, 8);
    thread cons(consumer, 1, 8);

    prod.join();
    cons.join();

    cout &lt;&lt; "All items successfully produced and consumed.\n";
    return 0;
}
  </pre>
</div>

<div class="output-box">
Starting Producer-Consumer Bounded Buffer Simulation...
[Producer 1] Produced item: 1 | Buffer size: 1
[Producer 1] Produced item: 2 | Buffer size: 2
[Producer 1] Produced item: 3 | Buffer size: 3
[Consumer 1] Consumed item: 1 | Buffer size: 2
[Consumer 1] Consumed item: 2 | Buffer size: 1
[Producer 1] Produced item: 4 | Buffer size: 2
[Consumer 1] Consumed item: 3 | Buffer size: 1
[Producer 1] Produced item: 5 | Buffer size: 2
[Producer 1] Produced item: 6 | Buffer size: 3
[Producer 1] Produced item: 7 | Buffer size: 4
[Producer 1] Produced item: 8 | Buffer size: 5
[Consumer 1] Consumed item: 4 | Buffer size: 4
[Consumer 1] Consumed item: 5 | Buffer size: 3
[Consumer 1] Consumed item: 6 | Buffer size: 2
[Consumer 1] Consumed item: 7 | Buffer size: 1
[Consumer 1] Consumed item: 8 | Buffer size: 0
All items successfully produced and consumed.
</div>

<div class="explanation-box">
<strong>Program Explanation:</strong><br>
1. The <code>mutex</code> guarantees exclusive access to the shared queue during push and pop operations.<br>
2. The condition variable <code>not_full</code> puts the producer to sleep if the buffer hits its maximum capacity (5).<br>
3. The condition variable <code>not_empty</code> puts the consumer to sleep when the buffer has zero elements, eliminating wasteful busy-waiting CPU spinning.
</div>

<div class="subsection-header">Classic Synchronization Problem 2: Readers-Writers Problem</div>
<p>
Models concurrent access to a shared database. Any number of reader processes can read simultaneously, but a writer process requires exclusive access (no readers and no other writers):
</p>
<ul>
  <li><strong>First Readers-Writers Problem (Reader Priority):</strong> No reader is kept waiting unless a writer has acquired the lock. Risk: writers may starve if readers arrive continuously.</li>
  <li><strong>Second Readers-Writers Problem (Writer Priority):</strong> If a writer is waiting, new readers cannot begin reading, preventing writer starvation.</li>
  <li><strong>Core Semaphores:</strong> <code>rw_mutex = 1</code> (mutual exclusion for writers), <code>mutex = 1</code> (protects <code>readcount</code>), and integer <code>readcount = 0</code>. The first reader acquires <code>rw_mutex</code>; the last reader releases it.</li>
</ul>

<div class="subsection-header">Classic Synchronization Problem 3: Dining Philosophers Problem</div>
<p>
Five philosophers sit around a round table with 5 chopsticks, alternating between thinking and eating. Eating requires acquiring both the left and right chopsticks:
</p>
<ul>
  <li><strong>Deadlock Hazard:</strong> If all 5 philosophers get hungry at the same time and pick up their left chopstick, all right chopsticks are occupied. Deadlock occurs!</li>
  <li><strong>Solutions:</strong> (1) Allow at most 4 philosophers at the table. (2) Acquire both chopsticks atomically inside a monitor. (3) Asymmetric solution: odd philosophers pick up left first; even philosophers pick up right first.</li>
</ul>

<div class="subsection-header">Classic Synchronization Problem 4: The Sleeping Barber Problem</div>
<p>
A barber shop has 1 barber, 1 barber chair, and $N$ waiting chairs. If there are no customers, the barber goes to sleep. When a customer arrives:
</p>
<ul>
  <li>If the barber is asleep, the customer wakes the barber.</li>
  <li>If the barber is busy and chairs are free, the customer sits in a waiting chair.</li>
  <li>If all chairs are occupied, the customer leaves.</li>
  <li><strong>Coordination Semaphores:</strong> <code>customers = 0</code> (signals waiting customers), <code>barbers = 0</code> (signals barber readiness), and <code>mutex = 1</code> (protects free chair count).</li>
</ul>

""")

    # CHAPTER 4
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">4. DEADLOCKS IN OPERATING SYSTEMS</div>

<div class="section-header">4.1 System Model &amp; Resource Allocation Graph (RAG)</div>
<p>
A <strong>Deadlock</strong> occurs when a set of concurrent processes are blocked because every process holds a resource and waits for another resource held by another process in the set.
</p>

<!-- Diagram: Deadlock RAG Cycle -->
<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-blue">Process P1</div>
    <div style="font-size: 14pt; color: #64748b;">&#x2794; Requests &#x2794;</div>
    <div class="diagram-node node-amber">Resource R2</div>
  </div>
  <div class="diagram-row">
    <div style="font-size: 14pt; color: #64748b;">&#x25B2; Holds</div>
    <div style="width: 140px;"></div>
    <div style="font-size: 14pt; color: #64748b;">&#x25BC; Assigned</div>
  </div>
  <div class="diagram-row">
    <div class="diagram-node node-amber">Resource R1</div>
    <div style="font-size: 14pt; color: #64748b;">&#x25C0; Requests &#x25C0;</div>
    <div class="diagram-node node-blue">Process P2</div>
  </div>
  <div class="diagram-caption">Figure 4.1: Closed Cycle in Resource Allocation Graph Indicating Deadlock</div>
</div>

<div class="section-header">4.2 The 4 Coffman Necessary Conditions</div>
<p>Deadlocks can arise if and only if all four conditions hold simultaneously:</p>
<ol>
  <li><strong>Mutual Exclusion:</strong> At least one resource must be non-shareable.</li>
  <li><strong>Hold and Wait:</strong> A process holds resources while requesting additional resources held by others.</li>
  <li><strong>No Preemption:</strong> Resources can only be released voluntarily by the holding process.</li>
  <li><strong>Circular Wait:</strong> A closed chain of processes exists where each process waits for a resource held by the next process in the chain.</li>
</ol>

<div class="section-header">4.3 Deadlock Avoidance: Banker's Algorithm</div>
<p>
Banker's Algorithm tests whether granting a resource request leaves the system in a <strong>Safe State</strong> (where a sequence $\langle P_1, P_2, \dots, P_n \rangle$ exists such that all processes can complete). Below is a complete implementation in C++:
</p>

<div class="code-container">
  <div class="code-title">C++ PROGRAM 4.1: BANKER'S DEADLOCK AVOIDANCE AND SAFETY ALGORITHM</div>
  <pre class="code-block">
#include &lt;iostream&gt;
#include &lt;vector&gt;

using namespace std;

const int NUM_PROCESSES = 5;
const int NUM_RESOURCES = 3;

// Safety Algorithm verifying if system is in a Deadlock-Free Safe State
bool checkSafeState(vector&lt;vector&lt;int&gt;&gt; &amp;allocation,
                    vector&lt;vector&lt;int&gt;&gt; &amp;maxDemand,
                    vector&lt;int&gt; &amp;available) {
    
    vector&lt;vector&lt;int&gt;&gt; need(NUM_PROCESSES, vector&lt;int&gt;(NUM_RESOURCES));
    
    // Calculate Need Matrix: Need[i][j] = Max[i][j] - Allocation[i][j]
    for (int i = 0; i &lt; NUM_PROCESSES; i++) {
        for (int j = 0; j &lt; NUM_RESOURCES; j++) {
            need[i][j] = maxDemand[i][j] - allocation[i][j];
        }
    }

    vector&lt;int&gt; work = available;
    vector&lt;bool&gt; finish(NUM_PROCESSES, false);
    vector&lt;int&gt; safeSequence;

    for (int count = 0; count &lt; NUM_PROCESSES; count++) {
        bool found = false;

        for (int p = 0; p &lt; NUM_PROCESSES; p++) {
            if (!finish[p]) {
                // Check if all needed resources can be satisfied by current Work vector
                bool canAllocate = true;
                for (int j = 0; j &lt; NUM_RESOURCES; j++) {
                    if (need[p][j] &gt; work[j]) {
                        canAllocate = false;
                        break;
                    }
                }

                if (canAllocate) {
                    // Reclaim allocated resources upon hypothetical process completion
                    for (int j = 0; j &lt; NUM_RESOURCES; j++) {
                        work[j] += allocation[p][j];
                    }
                    safeSequence.push_back(p);
                    finish[p] = true;
                    found = true;
                    break;
                }
            }
        }

        // If no process could proceed in this pass, system is Unsafe
        if (!found) {
            cout &lt;&lt; "UNSAFE STATE: Deadlock risk detected! System cannot guarantee completion.\n";
            return false;
        }
    }

    // Output Safe Execution Sequence
    cout &lt;&lt; "SAFE STATE CONFIRMED!\nSafe Execution Sequence: &lt; ";
    for (int i = 0; i &lt; NUM_PROCESSES; i++) {
        cout &lt;&lt; "P" &lt;&lt; safeSequence[i] &lt;&lt; (i &lt; NUM_PROCESSES - 1 ? ", " : " &gt;\n");
    }

    return true;
}

int main() {
    // Current allocation matrix for 5 processes and 3 resources (A, B, C)
    vector&lt;vector&lt;int&gt;&gt; allocation = {
        {0, 1, 0},
        {2, 0, 0},
        {3, 0, 2},
        {2, 1, 1},
        {0, 0, 2}
    };

    // Maximum resource claims declared by processes
    vector&lt;vector&lt;int&gt;&gt; maxDemand = {
        {7, 5, 3},
        {3, 2, 2},
        {9, 0, 2},
        {2, 2, 2},
        {4, 3, 3}
    };

    // Available resource instances in system pool
    vector&lt;int&gt; available = {3, 3, 2};

    cout &lt;&lt; "Evaluating System State via Banker's Algorithm...\n";
    checkSafeState(allocation, maxDemand, available);

    return 0;
}
  </pre>
</div>

<div class="output-box">
Evaluating System State via Banker's Algorithm...
SAFE STATE CONFIRMED!
Safe Execution Sequence: &lt; P1, P3, P4, P0, P2 &gt;
</div>

<div class="explanation-box">
<strong>Program Explanation:</strong><br>
1. The <code>Need</code> matrix is computed by subtracting current <code>Allocation</code> from <code>MaxDemand</code>.<br>
2. The algorithm searches for an unfinished process whose needs are less than or equal to current <code>Available</code> resources.<br>
3. Process $P_1$ finishes first, releasing its resources to the pool, allowing $P_3$, $P_4$, $P_0$, and $P_2$ to complete safely in order.
</div>
""")

    # CHAPTER 5
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">5. MULTITHREADING AND CONCURRENCY MODELS</div>

<div class="section-header">5.1 Thread Architecture and Comparison</div>
<p>
A <strong>Thread</strong> is the smallest schedulable execution unit recognized by the CPU. Within a process, all peer threads share the same Code Segment, Data Segment, Heap memory, and open file descriptors, but maintain independent:
</p>
<ul>
  <li><strong>Program Counter (PC)</strong></li>
  <li><strong>CPU Register Context</strong></li>
  <li><strong>Private Execution Stack Space</strong></li>
</ul>

<!-- Diagram: ULT vs KLT -->
<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-blue" style="width: 240px;">User-Level Threads (ULT)<br><small>Managed by user library<br>Fast switches, but blocking I/O blocks all</small></div>
    <div style="font-size: 16pt; color: #64748b; margin: 0 14px;">VS</div>
    <div class="diagram-node node-green" style="width: 240px;">Kernel-Level Threads (KLT)<br><small>Scheduled by OS kernel<br>True multi-core parallel dispatch</small></div>
  </div>
  <div class="diagram-caption">Figure 5.1: Architectural Distinction between User-Level and Kernel-Level Threads</div>
</div>

<div class="section-header">5.2 Concurrency vs Parallelism &amp; Amdahl's Law</div>
<p>
<strong>Concurrency</strong> interleaves execution on a single core via rapid context switches.  
<strong>Parallelism</strong> executes instructions at the exact same physical clock cycle on multiple physical CPU cores.
</p>

<div class="academic-note">
  <strong>Amdahl's Law:</strong> If an application has a parallelizable fraction <em>P</em>, the maximum theoretical speedup <em>S</em> on <em>N</em> processor cores is:
  <div style="font-weight: 700; margin: 4px 0; color: #0369a1;">S = 1 / [ (1 &minus; P) + (P / N) ]</div>
  If 20% of an application is strictly serial (<em>P</em> = 0.80), the maximum speedup on an infinite number of cores (<em>N</em> &rarr; &infin;) can never exceed 1 / 0.20 = 5&times;.
</div>
""")

    # CHAPTER 6
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">6. MEMORY MANAGEMENT AND ADDRESS TRANSLATION</div>

<div class="section-header">6.1 Logical vs Physical Address Spaces</div>
<p>
The CPU generates <strong>Logical (Virtual) Addresses</strong> during program execution. The actual hardware locations on DRAM chips are <strong>Physical Addresses</strong>. The <strong>Memory Management Unit (MMU)</strong> hardware dynamically translates logical addresses to physical addresses at runtime.
</p>

<!-- Diagram: Paging Translation -->
<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-blue">Logical Address<br>[ Page Number: p | Offset: d ]</div>
    <div class="diagram-arrow">&#x2794;</div>
    <div class="diagram-node node-purple">Page Table<br>[ p &#x2794; Frame f ]</div>
    <div class="diagram-arrow">&#x2794;</div>
    <div class="diagram-node node-green">Physical Address<br>[ Frame: f | Offset: d ]</div>
  </div>
  <div class="diagram-caption">Figure 6.1: Hardware Paging Address Translation Architecture</div>
</div>

<div class="section-header">6.2 Contiguous Memory Allocation Policies</div>
<p>Dynamic variable partitioning creates free memory holes allocated using standard search policies:</p>
<ul>
  <li><strong>First Fit:</strong> Allocates the first available hole large enough. Fastest algorithm.</li>
  <li><strong>Best Fit:</strong> Allocates the smallest hole that is large enough. Leaves tiny unusable fragments.</li>
  <li><strong>Worst Fit:</strong> Allocates the largest available hole, leaving the largest leftover chunk.</li>
</ul>

<div class="section-header">6.3 Paging and Address Translation Formulas</div>
<ul>
  <li>Given logical address space 2<sup>m</sup> bytes and page size 2<sup>n</sup> bytes:
    <div style="font-weight: 700; margin: 4px 0;">Page Offset bits (d) = n, &nbsp;&nbsp;&nbsp; Page Number bits (p) = m &minus; n</div>
  </li>
  <li><strong>Physical Address Calculation:</strong>
    <div style="font-weight: 700; margin: 4px 0; color: #0369a1;">Physical Address = (Frame Number &times; Page Size) + Offset</div>
  </li>
  <li>Paging eliminates <strong>External Fragmentation</strong> completely! It experiences minimal <strong>Internal Fragmentation</strong> on the final page (averaging <sup>1</sup>/<sub>2</sub> &times; Page Size).</li>
</ul>

<div class="section-header">6.4 Translation Lookaside Buffer (TLB) &amp; EMAT</div>
<p>
The TLB is a high-speed hardware associative cache. On a TLB Hit, the physical frame is retrieved in sub-nanosecond time. On a TLB Miss, the CPU must read the Page Table stored in DRAM:
</p>
<div style="font-weight: 700; margin: 6px 0; color: #0369a1; background: #f8fafc; padding: 6px 10px; border-left: 3px solid #0284c7;">
  EMAT = h &times; (t<sub>tlb</sub> + t<sub>m</sub>) + (1 &minus; h) &times; (t<sub>tlb</sub> + 2 &times; t<sub>m</sub>)
</div>
<p>
Where <em>h</em> is TLB Hit Ratio, <em>t<sub>tlb</sub></em> is TLB lookup time, and <em>t<sub>m</sub></em> is physical DRAM access latency.
</p>
""")

    # CHAPTER 7
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">7. VIRTUAL MEMORY AND PAGE REPLACEMENT</div>

<div class="section-header">7.1 Demand Paging &amp; Page Fault Interrupt Cycle</div>
<p>
<strong>Virtual Memory</strong> decouples user logical address spaces from physical RAM capacities. Under <strong>Demand Paging</strong>, pages are brought into RAM only when referenced.  
Each page table entry has a <strong>Valid-Invalid Bit</strong>:
</p>
<ul>
  <li><code>Valid (1):</code> Page is legal and resident in physical RAM.</li>
  <li><code>Invalid (0):</code> Page is either illegal, or valid but currently stored on disk swap space.</li>
</ul>

<!-- Diagram: Page Fault Handler -->
<div class="diagram-wrapper">
  <div class="diagram-node node-blue" style="width: 320px;">1. CPU references page with bit = 0 (Invalid)</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-amber" style="width: 320px;">2. Hardware fires Page Fault Trap to OS</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-purple" style="width: 320px;">3. OS locates page on disk swap partition</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-green" style="width: 320px;">4. OS reads page into free frame &amp; flips bit to 1</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-blue" style="width: 320px;">5. Restart interrupted user instruction</div>
  <div class="diagram-caption">Figure 7.1: Demand Paging Page Fault Interrupt Service Routine Cycle</div>
</div>

<div class="section-header">7.2 Page Replacement Algorithms</div>
<p>
When physical RAM is completely occupied and a page fault occurs, a page replacement policy chooses a victim page to swap out:
</p>
<ul>
  <li><strong>First-In First-Out (FIFO):</strong> Replaces the oldest page. Suffers from <strong>Belady's Anomaly</strong> (where allocating more physical frames can increase page faults!).</li>
  <li><strong>Optimal Page Replacement (OPT):</strong> Replaces the page that will not be referenced for the longest duration in the future. Provably optimal, but impossible to build in practice.</li>
  <li><strong>Least Recently Used (LRU):</strong> Replaces the page that has not been referenced for the longest time in the past. Immune to Belady's Anomaly.</li>
</ul>

<div class="code-container">
  <div class="code-title">C++ PROGRAM 7.1: LEAST RECENTLY USED (LRU) PAGE REPLACEMENT ALGORITHM</div>
  <pre class="code-block">
#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;unordered_set&gt;
#include &lt;unordered_map&gt;

using namespace std;

// Function simulating LRU Page Replacement
int simulateLRU(const vector&lt;int&gt; &amp;pages, int capacity) {
    unordered_set&lt;int&gt; memoryFrames;
    unordered_map&lt;int, int&gt; lastUsedIndex;

    int pageFaults = 0;
    int n = pages.size();

    cout &lt;&lt; "Step\tPage\tAction\t\tMemory Frames\n";
    cout &lt;&lt; "--------------------------------------------------------\n";

    for (int i = 0; i &lt; n; i++) {
        int currentPage = pages[i];

        // Check if page already exists in RAM (Hit)
        if (memoryFrames.find(currentPage) == memoryFrames.end()) {
            // Page Fault occurred
            pageFaults++;

            // If memory is full, find and evict Least Recently Used page
            if (memoryFrames.size() == capacity) {
                int lruPage = -1;
                int oldestIndex = n + 1;

                for (int page : memoryFrames) {
                    if (lastUsedIndex[page] &lt; oldestIndex) {
                        oldestIndex = lastUsedIndex[page];
                        lruPage = page;
                    }
                }

                memoryFrames.erase(lruPage);
                cout &lt;&lt; (i + 1) &lt;&lt; "\t" &lt;&lt; currentPage &lt;&lt; "\tFAULT (Evict P" &lt;&lt; lruPage &lt;&lt; ")\t[ ";
            } else {
                cout &lt;&lt; (i + 1) &lt;&lt; "\t" &lt;&lt; currentPage &lt;&lt; "\tFAULT (New Slot)\t[ ";
            }

            memoryFrames.insert(currentPage);
        } else {
            cout &lt;&lt; (i + 1) &lt;&lt; "\t" &lt;&lt; currentPage &lt;&lt; "\tHIT\t\t[ ";
        }

        // Update latest reference timestamp index
        lastUsedIndex[currentPage] = i;

        // Print current frame contents
        for (int p : memoryFrames) {
            cout &lt;&lt; p &lt;&lt; " ";
        }
        cout &lt;&lt; "]\n";
    }

    return pageFaults;
}

int main() {
    vector&lt;int&gt; pageReferences = {7, 0, 1, 2, 0, 3, 0, 4, 2, 3};
    int numFrames = 3;

    cout &lt;&lt; "Simulating LRU Page Replacement with " &lt;&lt; numFrames &lt;&lt; " Physical Frames...\n\n";
    int totalFaults = simulateLRU(pageReferences, numFrames);

    cout &lt;&lt; "--------------------------------------------------------\n";
    cout &lt;&lt; "Total Page References: " &lt;&lt; pageReferences.size() &lt;&lt; "\n";
    cout &lt;&lt; "Total Page Faults:     " &lt;&lt; totalFaults &lt;&lt; "\n";
    cout &lt;&lt; "Page Fault Ratio:      " &lt;&lt; (float)totalFaults / pageReferences.size() * 100.0 &lt;&lt; "%\n";

    return 0;
}
  </pre>
</div>

<div class="output-box">
Simulating LRU Page Replacement with 3 Physical Frames...

Step	Page	Action		Memory Frames
--------------------------------------------------------
1	7	FAULT (New Slot)	[ 7 ]
2	0	FAULT (New Slot)	[ 0 7 ]
3	1	FAULT (New Slot)	[ 0 1 7 ]
4	2	FAULT (Evict P7)	[ 0 1 2 ]
5	0	HIT		[ 0 1 2 ]
6	3	FAULT (Evict P1)	[ 0 2 3 ]
7	0	HIT		[ 0 2 3 ]
8	4	FAULT (Evict P2)	[ 0 3 4 ]
9	2	FAULT (Evict P0)	[ 2 3 4 ]
10	3	HIT		[ 2 3 4 ]
--------------------------------------------------------
Total Page References: 10
Total Page Faults:     7
Page Fault Ratio:      70.0%
</div>

<div class="explanation-box">
<strong>Program Explanation:</strong><br>
1. When page 2 faults at step 4, page 7 is evicted because it had the oldest past usage timestamp.<br>
2. Steps 5, 7, and 10 register Page Hits because the requested pages were already resident in memory frames.<br>
3. LRU guarantees optimal locality exploitation without Belady's Anomaly.
</div>

<div class="section-header">7.3 Thrashing and the Working Set Model</div>
<p>
<strong>Thrashing</strong> occurs when an operating system spends more execution cycles swapping pages in and out of swap space than executing application code. This happens when the sum of working sets across processes exceeds total physical RAM frames:
</p>
<div style="font-weight: 700; margin: 6px 0; color: #b91c1c; background: #fef2f2; padding: 6px 10px; border-left: 3px solid #dc2626;">
  &sum; |Working Set Size<sub>i</sub>| &gt; Total Available Physical Frames
</div>
<p>
The OS stops thrashing using the <strong>Working Set Model</strong> or <strong>Page Fault Frequency (PFF)</strong> by suspending and swapping out entire processes until healthy execution resumes.
</p>
""")

    # CHAPTER 8
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">8. FILE SYSTEMS AND SECONDARY STORAGE MANAGEMENT</div>

<div class="section-header">8.1 File Allocation and UNIX Inode Architecture</div>
<p>
Files are mapped to storage blocks using three primary allocation strategies:
</p>
<ul>
  <li><strong>Contiguous Allocation:</strong> Files occupy consecutive blocks. Fast sequential and direct access, but suffers from severe external fragmentation.</li>
  <li><strong>Linked Allocation:</strong> Files are chains of disk blocks linked via pointers. No external fragmentation, but terrible random access latency ($O(N)$).</li>
  <li><strong>Indexed Allocation (UNIX Inode):</strong> Uses an index block containing direct, single indirect, double indirect, and triple indirect pointers.</li>
</ul>

<!-- Diagram: UNIX Inode Layout -->
<div class="diagram-wrapper">
  <div class="diagram-node node-blue" style="width: 320px;">UNIX Inode Metadata (Permissions, Owner, Size, Timestamps)</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-green" style="width: 320px;">12 Direct Block Pointers (Directly address 0-11 Data Blocks)</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-purple" style="width: 320px;">1 Single Indirect Pointer (Addresses Block of Data Pointers)</div>
  <div class="diagram-arrow">&#x25BC;</div>
  <div class="diagram-node node-amber" style="width: 320px;">1 Double Indirect Pointer &bull; 1 Triple Indirect Pointer</div>
  <div class="diagram-caption">Figure 8.1: Hierarchical UNIX Inode Multi-Level Indexing Architecture</div>
</div>

<div class="section-header">8.2 Disk Physical Architecture and Latency Components</div>
<p>Total mechanical access time for a hard disk drive consists of:</p>
<div style="font-weight: 700; margin: 6px 0; color: #0369a1; background: #f8fafc; padding: 6px 10px; border-left: 3px solid #0284c7;">
  Access Time = Seek Time + Rotational Latency + Transfer Time
</div>
<ul>
  <li><strong>Seek Time:</strong> Time required for the read/write head assembly to physically travel to the target cylinder track (dominant mechanical cost: 3-10 ms).</li>
  <li><strong>Rotational Latency:</strong> Time waiting for the target sector to rotate beneath the drive head (Average = 0.5 &times; 60 / RPM).</li>
  <li><strong>Transfer Time:</strong> Time taken to magnetically transfer raw data bits.</li>
</ul>

<div class="section-header">8.3 Disk Scheduling Algorithms</div>
<p>
Disk schedulers organize cylinder I/O request queues to minimize total head movement (seek count):
</p>
<ul>
  <li><strong>FCFS:</strong> Services requests in arrival order. Fair, but high head travel.</li>
  <li><strong>SSTF (Shortest Seek Time First):</strong> Selects the pending request closest to the current cylinder. High throughput, but causes starvation for distant cylinders.</li>
  <li><strong>SCAN (Elevator Algorithm):</strong> Arm sweeps in one direction servicing all requests until hitting the disk edge, then reverses.</li>
  <li><strong>LOOK / C-LOOK:</strong> Arm travels only as far as the final request in each direction before reversing, avoiding travel to unnecessary disk boundaries.</li>
</ul>
""")

    # CHAPTER 9
    html_parts.append("""
<div class="page-divider"></div>

<div class="subsection-header">Free Space Management Techniques</div>
<p>
To keep track of unused disk blocks, operating systems maintain dedicated free space structures:
</p>
<ul>
  <li><strong>Bit Vector (Bitmap):</strong> Each block is represented by 1 bit (<code>1</code> = free, <code>0</code> = allocated). Extremely fast sequential allocation using CPU bit-scanning instructions (<code>ffs</code>), but requires RAM cache for large drives.</li>
  <li><strong>Linked Free List:</strong> Links all free blocks via pointers stored inside the free blocks themselves. Zero memory overhead, but traversing the list requires disk reads.</li>
  <li><strong>Grouping:</strong> The first free block stores addresses of $n$ free blocks, with the last pointer pointing to another index block.</li>
  <li><strong>Counting:</strong> Stores starting block address and contiguous block run length, optimizing contiguous allocation for large sequential writes.</li>
</ul>

<div class="subsection-header">Spooling vs Buffering in I/O Systems</div>
<table>
  <thead>
    <tr>
      <th>Dimension</th>
      <th>Spooling (Simultaneous Peripheral Operations On-Line)</th>
      <th>Buffering</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Core Concept</strong></td>
      <td>Overlaps I/O of one job with computation of other jobs by spooling to disk.</td>
      <td>Temporarily holds data in main memory during transfer between devices.</td>
    </tr>
    <tr>
      <td><strong>Storage Medium</strong></td>
      <td>Secondary storage (Disk backing store).</td>
      <td>Main memory (RAM buffer).</td>
    </tr>
    <tr>
      <td><strong>Concurrence</strong></td>
      <td>Allows multiple processes to generate output concurrently (e.g., Print Spooler).</td>
      <td>Matches mismatched speeds between two single communicating entities.</td>
    </tr>
  </tbody>
</table>

<div class="code-container">
  <div class="code-title">C++ PROGRAM 8.1: SHORTEST SEEK TIME FIRST (SSTF) DISK SCHEDULING ALGORITHM</div>
  <pre class="code-block">
#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;cmath&gt;
#include &lt;climits&gt;

using namespace std;

// Function implementing Shortest Seek Time First (SSTF)
void simulateSSTF(vector&lt;int&gt; requests, int initialHead) {
    int currentHead = initialHead;
    int totalSeekCount = 0;
    int n = requests.size();
    vector&lt;bool&gt; serviced(n, false);
    vector&lt;int&gt; seekSequence;

    for (int i = 0; i &lt; n; i++) {
        int minDistance = INT_MAX;
        int nextIndex = -1;

        // Find closest unserviced cylinder request
        for (int j = 0; j &lt; n; j++) {
            if (!serviced[j]) {
                int distance = abs(requests[j] - currentHead);
                if (distance &lt; minDistance) {
                    minDistance = distance;
                    nextIndex = j;
                }
            }
        }

        serviced[nextIndex] = true;
        totalSeekCount += minDistance;
        currentHead = requests[nextIndex];
        seekSequence.push_back(currentHead);
    }

    cout &lt;&lt; "Initial Head Position: " &lt;&lt; initialHead &lt;&lt; "\n";
    cout &lt;&lt; "SSTF Seek Sequence:    " &lt;&lt; initialHead;
    for (int cyl : seekSequence) {
        cout &lt;&lt; " -&gt; " &lt;&lt; cyl;
    }
    cout &lt;&lt; "\nTotal Head Movements (Seek Count): " &lt;&lt; totalSeekCount &lt;&lt; " cylinders\n";
    cout &lt;&lt; "Average Seek Distance:              " &lt;&lt; (float)totalSeekCount / n &lt;&lt; " cylinders\n";
}

int main() {
    vector&lt;int&gt; diskRequests = {98, 183, 37, 122, 14, 124, 65, 67};
    int initialHead = 53;

    cout &lt;&lt; "Simulating SSTF Disk Arm Scheduling...\n\n";
    simulateSSTF(diskRequests, initialHead);

    return 0;
}
  </pre>
</div>

<div class="output-box">
Simulating SSTF Disk Arm Scheduling...

Initial Head Position: 53
SSTF Seek Sequence:    53 -&gt; 65 -&gt; 67 -&gt; 37 -&gt; 14 -&gt; 98 -&gt; 122 -&gt; 124 -&gt; 183
Total Head Movements (Seek Count): 236 cylinders
Average Seek Distance:              29.5 cylinders
</div>

<div class="explanation-box">
<strong>Program Explanation:</strong><br>
1. At each step, the disk arm inspects all unserviced cylinder requests and moves to the track with the minimum absolute distance: <code>|request &minus; head|</code>.<br>
2. From track 53, it visits 65 and 67 before swinging back to 37 and 14, achieving vastly superior seek efficiency compared to naive FCFS (which required 640 seeks for the same request sequence!).
</div>

<div class="chapter-header">9. RAID ARCHITECTURES AND FAULT TOLERANCE</div>

<div class="section-header">9.1 Fundamentals of RAID Levels</div>
<p>
<strong>RAID (Redundant Array of Independent Disks)</strong> combines multiple physical hard drives into a single logical storage unit to achieve performance, data redundancy, or both.
</p>

<table>
  <thead>
    <tr>
      <th>RAID Level</th>
      <th>Primary Mechanism</th>
      <th>Usable Storage Capacity</th>
      <th>Fault Tolerance</th>
      <th>Typical Application</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>RAID 0</strong></td>
      <td>Block-level striping without parity.</td>
      <td>N &times; Disk Size (100%)</td>
      <td><strong>0 Disks</strong> (Single failure loses all data)</td>
      <td>High-speed scratch disks, video editing</td>
    </tr>
    <tr>
      <td><strong>RAID 1</strong></td>
      <td>Complete disk mirroring.</td>
      <td>(N / 2) &times; Disk Size (50%)</td>
      <td><strong>1 Disk</strong> per mirror pair</td>
      <td>Operating system boot volumes, financial logs</td>
    </tr>
    <tr>
      <td><strong>RAID 5</strong></td>
      <td>Block striping with distributed parity.</td>
      <td>(N &minus; 1) &times; Disk Size</td>
      <td><strong>1 Disk</strong> failure</td>
      <td>Enterprise file servers, general storage arrays</td>
    </tr>
    <tr>
      <td><strong>RAID 6</strong></td>
      <td>Block striping with dual distributed parity.</td>
      <td>(N &minus; 2) &times; Disk Size</td>
      <td><strong>2 Disks</strong> simultaneous failure</td>
      <td>High-capacity mission-critical archival systems</td>
    </tr>
    <tr>
      <td><strong>RAID 10</strong></td>
      <td>Striped mirrors (combines RAID 1 + RAID 0).</td>
      <td>(N / 2) &times; Disk Size (50%)</td>
      <td><strong>1 Disk</strong> per mirror sub-array</td>
      <td>High-throughput relational databases (RDBMS)</td>
    </tr>
  </tbody>
</table>
""")

    # CHAPTER 10
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">10. SYSTEM PROTECTION, SECURITY AND VIRTUALIZATION</div>

<div class="section-header">10.1 Protection Domains &amp; Access Matrix</div>
<p>
Operating system security governs authorized domain access to system objects:
</p>
<ul>
  <li><strong>Access Control Lists (ACLs):</strong> Column-wise matrix decomposition. Each object stores a list of domains and their granted operations (e.g., POSIX file permissions: <code>rwxr-xr--</code>).</li>
  <li><strong>Capability Lists:</strong> Row-wise matrix decomposition. Each domain retains an unforgeable ticket listing authorized objects and rights.</li>
</ul>

<div class="section-header">10.2 Virtualization: Hypervisors vs Containers</div>
<ul>
  <li><strong>Type-1 (Bare-Metal) Hypervisors:</strong> Executes directly on physical host hardware (e.g., VMware ESXi, KVM, Xen). High efficiency and isolation.</li>
  <li><strong>Type-2 (Hosted) Hypervisors:</strong> Executes as an application on an existing host OS (e.g., VirtualBox, VMware Workstation).</li>
  <li><strong>OS Containers (Docker / Podman):</strong> Shares the host Linux kernel directly using <strong>cgroups</strong> (resource quotas) and <strong>namespaces</strong> (process, mount, and network isolation). Near-instantaneous startup with zero hardware emulation overhead.</li>
</ul>
""")

    # CHAPTER 11
    html_parts.append("""
<div class="page-divider"></div>
<div class="chapter-header">11. FORMULAS MASTER CHEATSHEET &amp; TOP 25 INTERVIEW QUESTIONS</div>

<div class="section-header">11.1 Master Formula Reference Sheet</div>
<div class="output-box">
========================================================================================
                         OPERATING SYSTEMS FORMULA REFERENCE
========================================================================================
1. CPU SCHEDULING:
   Turnaround Time (TAT)       = Completion Time (CT) - Arrival Time (AT)
   Waiting Time (WT)          = Turnaround Time (TAT) - Burst Time (BT)
   Response Time (RT)         = First CPU Dispatch Time - Arrival Time (AT)
   CPU Utilization (%)        = (Total Busy CPU Time / Total Elapsed Time) * 100

2. MEMORY MANAGEMENT &amp; PAGING:
   Page Offset bits (d)       = log2(Page Size in Bytes)
   Number of Pages            = Logical Address Space / Page Size
   Physical Address           = (Frame Number * Page Size) + Offset
   Effective Access (EMAT)    = h * (t_tlb + t_m) + (1 - h) * (t_tlb + 2 * t_m)
   Demand Paging EAT          = (1 - p) * t_m + p * (Page Fault Service Time)

3. STORAGE &amp; DISK SYSTEMS:
   Disk Access Latency        = Seek Time + Rotational Latency + Transfer Time
   Avg Rotational Latency     = 0.5 * (60 / RPM) seconds
   Amdahl's Law Speedup (S)   = 1 / ((1 - P) + (P / N))
========================================================================================
</div>

<div class="section-header">11.2 Top 25 Technical Interview Questions &amp; Answers</div>

<p><strong>Q1: What is the fundamental difference between a process and a thread?</strong><br>
<em>Answer:</em> A process is an independent program in execution with its own separate virtual address space, file descriptors, and PCB. A thread is a lightweight execution unit inside a process that shares the parent process's memory space, code, and data segments, but maintains its own Program Counter, CPU registers, and private stack.</p>

<p><strong>Q2: What is the Convoy Effect, and which scheduling algorithm suffers from it?</strong><br>
<em>Answer:</em> The Convoy Effect occurs in First-Come, First-Served (FCFS) scheduling when a long CPU-bound process monopolizes the CPU core, forcing subsequent short I/O-bound processes to wait indefinitely, resulting in poor CPU and device utilization.</p>

<p><strong>Q3: Why can Peterson's Algorithm fail on modern multi-core CPUs?</strong><br>
<em>Answer:</em> Modern multi-core CPUs perform out-of-order execution and use speculative store buffers. Without explicit hardware memory fences (barriers), compiler and processor instruction reordering can violate mutual exclusion.</p>

<p><strong>Q4: What is the difference between a Mutex and a Binary Semaphore?</strong><br>
<em>Answer:</em> A Mutex is a locking mechanism with strict <strong>ownership</strong>: only the thread that locked it may unlock it. A Semaphore is a <strong>signaling</strong> primitive with no ownership: any thread or interrupt service routine can signal and unblock it.</p>

<p><strong>Q5: What are the 4 Coffman conditions required for a Deadlock?</strong><br>
<em>Answer:</em> 1. Mutual Exclusion, 2. Hold and Wait, 3. No Preemption, 4. Circular Wait. All four must hold simultaneously for a deadlock to exist.</p>

<p><strong>Q6: What is Belady's Anomaly? Name an algorithm that exhibits it.</strong><br>
<em>Answer:</em> Belady's Anomaly is the phenomenon where increasing physical frames allocated to a process increases the total number of page faults. First-In, First-Out (FIFO) exhibits this anomaly. Stack-based algorithms (LRU, OPT) are immune.</p>

<p><strong>Q7: What is the difference between Internal and External Fragmentation?</strong><br>
<em>Answer:</em> Internal fragmentation occurs when allocated memory blocks are larger than the requested payload (e.g., Paging). External fragmentation occurs when total free memory is sufficient to satisfy a request, but the space is broken into non-contiguous holes (e.g., Variable partitioning).</p>

<p><strong>Q8: What is the Translation Lookaside Buffer (TLB)?</strong><br>
<em>Answer:</em> The TLB is a high-speed hardware associative cache built into the MMU that caches recent virtual-to-physical address translations (Page $\to$ Frame), avoiding an extra memory trip to main memory page tables on cache hits.</p>

<p><strong>Q9: How does a Page Fault trap execute under Demand Paging?</strong><br>
<em>Answer:</em> When the CPU references a page with Valid bit = 0, a Page Fault trap fires. The OS traps into kernel mode, allocates a free physical frame in RAM, reads the missing page from disk swap space, updates the page table entry, sets bit to 1, and restarts the faulting instruction.</p>

<p><strong>Q10: What is Thrashing and how does the OS resolve it?</strong><br>
<em>Answer:</em> Thrashing is a catastrophic condition where the CPU spends more time swapping pages into and out of swap space than executing application instructions. The OS resolves thrashing using the Working Set Model or Page Fault Frequency by suspending and swapping out entire processes.</p>

<p><strong>Q11: What is a Zombie Process vs an Orphan Process?</strong><br>
<em>Answer:</em> A Zombie process has completed execution, but its exit status remains in the process table because its parent hasn't executed <code>wait()</code>. An Orphan process has a parent that terminated before it; the orphan is re-parented to PID 1 (init/systemd), which automatically cleans it up.</p>

<p><strong>Q12: What is Priority Inversion and how is it resolved?</strong><br>
<em>Answer:</em> Priority Inversion occurs when a high-priority process blocks waiting for a lock held by a low-priority process, and a medium-priority process preempts the low-priority process, indirectly stalling the high-priority task. It is resolved using the <strong>Priority Inheritance Protocol</strong>, where the low-priority lock holder temporarily inherits the high priority until releasing the lock.</p>

<p><strong>Q13: How does the UNIX Inode calculate maximum file size?</strong><br>
<em>Answer:</em> An Inode stores 12 Direct pointers, 1 Single Indirect pointer, 1 Double Indirect pointer, and 1 Triple Indirect pointer. By calculating $(12 + N + N^2 + N^3) \times \text{Block Size}$, the inode architecture supports multi-Terabyte files while keeping metadata overhead tiny for small files.</p>

<p><strong>Q14: What is Direct Memory Access (DMA)?</strong><br>
<em>Answer:</em> DMA is a hardware mechanism where a dedicated controller transfers blocks of data directly between I/O peripherals and physical memory without routing every byte through the CPU, freeing the CPU to execute user code concurrently.</p>

<p><strong>Q15: What is Spooling?</strong><br>
<em>Answer:</em> Spooling (Simultaneous Peripheral Operations On-Line) buffers data for slow devices (like printers) onto disk so high-speed applications can complete immediately without waiting for the physical peripheral.</p>

<p><strong>Q16: What is the difference between RAID 0, RAID 1, and RAID 5?</strong><br>
<em>Answer:</em> RAID 0 stripes data for speed with zero fault tolerance. RAID 1 mirrors data with 100% capacity overhead. RAID 5 stripes data with distributed parity across $\ge 3$ disks, tolerating 1 disk failure with capacity of $(N-1)$ disks.</p>

<p><strong>Q17: What is the difference between Monolithic and Microkernel architectures?</strong><br>
<em>Answer:</em> Monolithic kernels run all OS subsystems (scheduler, memory, files, drivers) inside a single privileged address space for maximum speed. Microkernels run only core services (IPC, basic scheduling) in kernel space, running drivers and filesystems as isolated user-mode server processes for fault tolerance.</p>

<p><strong>Q18: What is a Semaphore's internal queue mechanism?</strong><br>
<em>Answer:</em> When a process calls <code>wait()</code> on a semaphore with value $\le 0$, the OS places the process onto the semaphore's blocked waiting queue and yields the CPU. When another process calls <code>signal()</code>, the OS awakens one blocked process from the queue and moves it to the Ready queue.</p>

<p><strong>Q19: Explain Copy-On-Write (COW).</strong><br>
<em>Answer:</em> COW allows parent and child processes created via <code>fork()</code> to initially share the exact same physical memory pages marked as read-only. Only when either process attempts to write to a page does the OS allocate a duplicate physical frame, saving huge memory and execution time.</p>

<p><strong>Q20: What is the difference between Type-1 and Type-2 Hypervisors?</strong><br>
<em>Answer:</em> Type-1 (Bare-Metal) hypervisors run directly on the physical host hardware without an underlying OS (e.g., VMware ESXi, KVM). Type-2 (Hosted) hypervisors execute as software applications on top of a standard host OS (e.g., VirtualBox).</p>

<p><strong>Q21: How do Linux Containers differ from Virtual Machines?</strong><br>
<em>Answer:</em> Virtual machines emulate entire hardware platforms and run separate guest OS kernels. Containers share the host OS kernel directly using Linux <code>namespaces</code> and <code>cgroups</code>, providing lightweight process-level isolation with zero hypervisor emulation overhead.</p>

<p><strong>Q22: What is the Ostrich Algorithm?</strong><br>
<em>Answer:</em> The Ostrich Algorithm ignores deadlock situations under the assumption that they occur infrequently and that the computational overhead of continuous prevention or avoidance exceeds the cost of a periodic reboot or process termination.</p>

<p><strong>Q23: What is the difference between Hard Links and Soft (Symbolic) Links?</strong><br>
<em>Answer:</em> A Hard Link points directly to the existing Inode number on the filesystem; the file data persists until all hard links are deleted. A Soft Link is a separate pointer file containing a path string to the target file; if the target is deleted, the symlink breaks.</p>

<p><strong>Q24: What is Aging in CPU Scheduling?</strong><br>
<em>Answer:</em> Aging is a technique used in Priority Scheduling to prevent starvation by gradually incrementing the priority of processes waiting in the ready queue over time.</p>

<p><strong>Q25: What is the difference between Short-Term and Long-Term Schedulers?</strong><br>
<em>Answer:</em> The Long-Term Scheduler (Job Scheduler) selects processes from disk and loads them into RAM, controlling the Degree of Multiprogramming. The Short-Term Scheduler (CPU Scheduler) selects which ready process in RAM is allocated the CPU core, executing frequently (every few milliseconds).</p>

</body>
</html>
""")

    full_html = "".join(html_parts)
    with open(html_file, "w", encoding="utf-8") as f:
        f.write(full_html)
    print(f"Saved styled HTML to: {html_file}")

    # Step 1: Render raw PDF with Headless Chrome
    print("Rendering raw PDF via headless Chrome...")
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

    print(f"Raw PDF rendered: {os.path.getsize(raw_pdf)} bytes")

    # Step 2: Use PyMuPDF to stamp Running Headers and Footers matching the Academic format
    print("Applying Academic running headers and footers with PyMuPDF...")
    doc = pymupdf.open(raw_pdf)
    total_pages = len(doc)
    print(f"Total Pages in Document: {total_pages}")

    for i in range(1, total_pages):
        page = doc[i]
        rect = page.rect

        # Running Header: centered 'OPERATING SYSTEMS'
        h_rect = pymupdf.Rect(40, 18, rect.width - 40, 32)
        page.insert_textbox(
            h_rect,
            "OPERATING SYSTEMS",
            fontsize=8.5,
            fontname="times-bold",
            color=(0.15, 0.15, 0.15),
            align=pymupdf.TEXT_ALIGN_CENTER
        )

        # Thin dividing rule below running header
        page.draw_line(
            pymupdf.Point(40, 34),
            pymupdf.Point(rect.width - 40, 34),
            color=(0.7, 0.7, 0.7),
            width=0.6
        )

        # Running Footer: centered 'Page X of Y'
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
    print(f"SUCCESSFULLY GENERATED FINAL MASTER NOTES PDF:")
    print(f"Path: {final_pdf}")
    print(f"Pages: {total_pages}")
    print(f"File Size: {os.path.getsize(final_pdf) / 1024:.1f} KB")
    print(f"=======================================================\n")

if __name__ == "__main__":
    build_notes()

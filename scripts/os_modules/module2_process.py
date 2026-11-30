# Module 2: Process Scheduling

def get_module_2():
    return """
<div class="page-divider"></div>
<div class="chapter-header" id="mod2">2. Process Scheduling</div>

<div class="section-header">2.1 Process Introduction</div>
<p>
A <strong>Process</strong> is an active program in execution. While a program is a passive entity stored on disk (an executable binary file such as <code>a.out</code> or <code>calc.exe</code>), a process is an active entity loaded into physical memory with an assigned Program Counter, stack pointer, and dedicated hardware resources.
</p>

<div class="subsection-header">Process Memory Layout</div>
<p>
The virtual address space of a modern operating system process is partitioned into five distinct logical segments:
</p>

<div class="diagram-wrapper">
  <div class="diagram-node node-purple">Stack Segment &darr; (Grows Downward: Function call frames, local variables, return addresses)</div>
  <div class="diagram-node node-amber">&uarr; Free Unallocated Virtual Memory Space &darr;</div>
  <div class="diagram-node node-blue">Heap Segment &uarr; (Grows Upward: Dynamically allocated memory via malloc/free, new/delete)</div>
  <div class="diagram-node node-green">BSS Segment (Uninitialized global and static variables, zero-filled by OS)</div>
  <div class="diagram-node node-green">Data Segment (Initialized global and static variables)</div>
  <div class="diagram-node node-purple">Text Segment (Compiled machine code instructions; Read-Only and Shared)</div>
  <div class="diagram-caption">Figure 2.1: Canonical Process Virtual Memory Layout Architecture</div>
</div>

<ul>
  <li><strong>Text Segment:</strong> Contains the executable machine code instructions. Marked read-only by the MMU to prevent accidental runtime self-modification; shared across multiple instances of the same program.</li>
  <li><strong>Data Segment:</strong> Stores global and static variables explicitly initialized by the programmer before execution (e.g., <code>int max_users = 100;</code>).</li>
  <li><strong>BSS Segment (Block Started by Symbol):</strong> Holds uninitialized global and static variables (e.g., <code>int counter;</code>). Filled with zeroes by the kernel upon process creation.</li>
  <li><strong>Heap Segment:</strong> Region managed dynamically by runtime memory allocators (<code>malloc()</code>, <code>calloc()</code>, <code>free()</code>). Expands upward toward higher memory addresses.</li>
  <li><strong>Stack Segment:</strong> Manages function call frames, local automatic variables, caller return addresses, and register state. Expands downward toward lower memory addresses.</li>
</ul>

<div class="section-header">2.2 Process Control Block (PCB)</div>
<p>
The <strong>Process Control Block (PCB)</strong>, also known as the <em>Task Descriptor</em> (<code>task_struct</code> in Linux), is a vital kernel data structure that encapsulates all state information associated with an active process:
</p>

<table>
  <thead>
    <tr>
      <th>PCB Field</th>
      <th>Architectural Purpose &amp; Content</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Process Identifier (PID)</strong></td>
      <td>A unique positive integer assigned by the kernel upon process creation to index and manage the process.</td>
    </tr>
    <tr>
      <td><strong>Process State</strong></td>
      <td>Current execution state: <em>New, Ready, Running, Waiting, Terminated, Suspended</em>.</td>
    </tr>
    <tr>
      <td><strong>Program Counter (PC)</strong></td>
      <td>Address of the next machine instruction to be fetched and executed by the CPU for this process.</td>
    </tr>
    <tr>
      <td><strong>CPU Registers</strong></td>
      <td>Saved contents of hardware registers (Accumulator, Index registers, Stack Pointer, Condition Codes) during context switching.</td>
    </tr>
    <tr>
      <td><strong>CPU Scheduling Information</strong></td>
      <td>Process priority level, scheduling queue pointers, remaining execution quantum, CPU burst history.</td>
    </tr>
    <tr>
      <td><strong>Memory Management Info</strong></td>
      <td>Base and limit register values, pointers to Page Tables, or Segment Tables defining the process address space.</td>
    </tr>
    <tr>
      <td><strong>Accounting Information</strong></td>
      <td>Total CPU time consumed, clock ticks elapsed, memory usage limits, account identifiers.</td>
    </tr>
    <tr>
      <td><strong>I/O Status Information</strong></td>
      <td>List of open file descriptors, allocated I/O devices, and outstanding block storage requests.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">2.3 Process Table</div>
<p>
The operating system maintains a global <strong>Process Table</strong> residing in protected kernel memory. The Process Table is organized as an array or doubly linked list of pointers to every active PCB in the system. When a context switch occurs, the kernel uses the Process Table to locate the PCB of the interrupted process, save its CPU register state, and restore the register state of the newly chosen process.
</p>

<div class="section-header">2.4 Process Management Introduction</div>
<p>
Process management coordinates the creation, execution, and cleanup of concurrent workloads:
</p>
<ul>
  <li><strong>Process Creation:</strong> Triggered by system initialization, user command invocation, or batch job submission. In POSIX systems, <code>fork()</code> clones the calling process, followed by <code>execve()</code> to load a new program image.</li>
  <li><strong>Process Termination:</strong> Occurs when a process finishes execution (via <code>exit()</code>) or is killed by a signal (e.g., <code>SIGKILL</code>). Resources (memory, open files) are released to the OS.</li>
  <li><strong>Zombie Process:</strong> A process that has completed execution, but its PCB remains in the Process Table because its parent has not yet read its exit status via <code>wait()</code>. Consumes PID space.</li>
  <li><strong>Orphan Process:</strong> A child process whose parent terminated while the child was still running. Adopted by PID 1 (<code>systemd</code>/<code>init</code>), which automatically reaps it upon exit.</li>
  <li><strong>Daemon Process:</strong> A long-running background process without a controlling terminal, providing system services (e.g., <code>sshd</code>, <code>cron</code>, <code>httpd</code>).</li>
</ul>

<div class="section-header">2.5 Process States</div>
<p>
During its lifetime, a process transitions between well-defined states based on scheduler decisions and hardware events:
</p>

<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-purple">New (Admitted)</div>
    <div class="diagram-arrow">&rarr;</div>
    <div class="diagram-node node-blue">Ready (In RAM)</div>
    <div class="diagram-arrow">&harr; Scheduler Dispatch / Interrupt &harr;</div>
    <div class="diagram-node node-green">Running (On CPU)</div>
  </div>
  <div class="diagram-arrow">&darr; Swap Out / In &darr; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &darr; I/O Wait / Event Done &uarr;</div>
  <div class="diagram-row">
    <div class="diagram-node node-amber">Suspended-Ready (On Disk)</div>
    <div class="diagram-arrow">&larr; Event Occurs &larr;</div>
    <div class="diagram-node node-amber">Suspended-Blocked (On Disk)</div>
    <div class="diagram-arrow">&larr; Swap Out / In &larr;</div>
    <div class="diagram-node node-blue">Waiting / Blocked (In RAM)</div>
  </div>
  <div class="diagram-caption">Figure 2.2: 7-State Process Lifecycle State Transition Model</div>
</div>

<ul>
  <li><strong>New:</strong> The process is being created and its PCB allocated, but it has not yet been loaded into main memory.</li>
  <li><strong>Ready:</strong> The process resides in main memory, possesses all necessary resources, and is queued waiting for CPU allocation.</li>
  <li><strong>Running:</strong> The CPU core is actively executing the process's machine instructions.</li>
  <li><strong>Waiting / Blocked:</strong> The process cannot execute because it is waiting for an external event (e.g., disk I/O, network packet, lock release).</li>
  <li><strong>Terminated:</strong> The process has completed execution; OS is reclaiming its allocated resources.</li>
  <li><strong>Suspended-Ready:</strong> Process was in the Ready state, but physical RAM was exhausted; swapped to disk secondary storage.</li>
  <li><strong>Suspended-Blocked:</strong> Process was blocked waiting for an I/O event and was swapped out to disk.</li>
</ul>

<div class="section-header">2.6 Process Schedulers</div>
<table>
  <thead>
    <tr>
      <th>Scheduler Dimension</th>
      <th>Long-Term Scheduler (Job)</th>
      <th>Medium-Term Scheduler (Swapper)</th>
      <th>Short-Term Scheduler (CPU)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Primary Role</strong></td>
      <td>Selects jobs from disk job pool and loads them into physical RAM ready queue.</td>
      <td>Swaps processes between physical RAM and disk swap space (Suspended states).</td>
      <td>Selects the next ready process from RAM and allocates the physical CPU core.</td>
    </tr>
    <tr>
      <td><strong>Invocation Frequency</strong></td>
      <td>Infrequent (seconds to minutes); slow.</td>
      <td>Medium frequency (hundreds of milliseconds).</td>
      <td>Extremely frequent (every 10&ndash;100 milliseconds); microsecond speed.</td>
    </tr>
    <tr>
      <td><strong>Degree of Multiprogramming</strong></td>
      <td>Controls the total degree of multiprogramming directly.</td>
      <td>Reduces the degree of multiprogramming under memory pressure.</td>
      <td>Has zero direct effect on degree of multiprogramming.</td>
    </tr>
    <tr>
      <td><strong>Workload Balance</strong></td>
      <td>Selects a balanced mix of CPU-bound and I/O-bound jobs.</td>
      <td>Alleviates thrashing and RAM contention.</td>
      <td>Optimizes real-time responsiveness and CPU throughput.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">2.7 CPU Scheduling Algorithms</div>
<p>
CPU scheduling evaluates processes against five fundamental performance metrics:
</p>
<div class="math-block">
  Turnaround Time (TAT) = Completion Time (CT) &minus; Arrival Time (AT)<br>
  Waiting Time (WT) = Turnaround Time (TAT) &minus; Burst Time (BT)<br>
  Response Time (RT) = First CPU Allocation Time &minus; Arrival Time (AT)
</div>

<div class="subsection-header">1. First-Come, First-Served (FCFS)</div>
<p>
Non-preemptive algorithm that allocates the CPU in the strict order of arrival. Suffers from the <strong>Convoy Effect</strong>: when a long CPU-bound process runs, numerous short I/O-bound processes are blocked waiting behind it, severely degrading average waiting time and device utilization.
</p>

<div class="subsection-header">2. Shortest Job First (SJF) &amp; Shortest Remaining Time First (SRTF)</div>
<p>
SJF selects the process with the smallest CPU burst time. <strong>SJF is provably optimal</strong> for minimizing average waiting time among non-preemptive algorithms. Its preemptive counterpart is <strong>SRTF</strong>: when a new process arrives with a burst time less than the remaining time of the running process, the CPU is preempted. Drawback: requires predicting future burst times (using exponential smoothing: $\tau_{n+1} = \alpha t_n + (1 - \alpha)\tau_n$) and risks starvation of long jobs.
</p>

<div class="subsection-header">3. Round Robin (RR) Scheduling</div>
<p>
Preemptive algorithm tailored for time-sharing systems. Each process is allocated a fixed time slice called a <strong>Time Quantum ($q$)</strong>:
</p>
<ul>
  <li>If $q \to \infty$, Round Robin degenerates into FCFS.</li>
  <li>If $q$ is extremely small, context switching overhead dominates CPU time, collapsing throughput.</li>
  <li>Rule of thumb: Choose $q$ such that 80% of CPU bursts are shorter than $q$.</li>
</ul>

<div class="subsection-header">4. Priority Scheduling &amp; Multilevel Feedback Queue (MLFQ)</div>
<p>
Priority scheduling allocates the CPU to the highest-priority job. Preemptive or non-preemptive. In <strong>Multilevel Queue (MLQ)</strong>, processes are permanently partitioned into separate queues (e.g., Foreground Interactive vs Background Batch). <strong>Multilevel Feedback Queue (MLFQ)</strong> allows processes to move between queues based on their CPU burst history: I/O-intensive jobs remain in high-priority short-quantum queues, while CPU-bound jobs sink to lower-priority long-quantum queues.
</p>

<div class="section-header">2.8 Preemptive vs Non-Preemptive Scheduling</div>
<table>
  <thead>
    <tr>
      <th>Comparison Dimension</th>
      <th>Preemptive Scheduling</th>
      <th>Non-Preemptive Scheduling</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Core Logic</strong></td>
      <td>The OS kernel can forcibly interrupt a currently running process to grant CPU to a higher-priority or newly scheduled task.</td>
      <td>Once a process is allocated the CPU, it runs uninterrupted until it voluntarily yields for I/O or terminates.</td>
    </tr>
    <tr>
      <td><strong>State Transitions</strong></td>
      <td>Running &rarr; Ready, or Running &rarr; Waiting.</td>
      <td>Only Running &rarr; Waiting, or Running &rarr; Terminated.</td>
    </tr>
    <tr>
      <td><strong>Context Switching Overhead</strong></td>
      <td>High overhead; frequent state saving, register restoration, and CPU cache invalidation.</td>
      <td>Low overhead; context switching occurs only upon process completion or I/O yield.</td>
    </tr>
    <tr>
      <td><strong>Responsiveness</strong></td>
      <td>High; prevents interactive tasks from waiting behind heavy batch jobs.</td>
      <td>Low; long batch jobs monopolize the CPU, causing poor response times.</td>
    </tr>
    <tr>
      <td><strong>Algorithms</strong></td>
      <td>Round Robin, SRTF, Preemptive Priority, Multilevel Feedback Queue.</td>
      <td>FCFS, Non-Preemptive SJF, Non-Preemptive Priority.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">2.9 Dispatcher vs Scheduler</div>
<table>
  <thead>
    <tr>
      <th>Comparison Parameter</th>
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
      <td>(1) Saves old context, (2) Switches mode bit to User Mode, (3) Jumps to proper program PC.</td>
    </tr>
    <tr>
      <td><strong>Timing Metric</strong></td>
      <td>Determines overall turnaround, waiting, and throughput metrics.</td>
      <td>Responsible for <strong>Dispatch Latency</strong> (time taken to stop one process and start another).</td>
    </tr>
  </tbody>
</table>

<div class="section-header">2.10 Starvation and Aging in Operating Systems</div>
<p>
<strong>Starvation (Indefinite Blocking)</strong> occurs when a runnable process is ready to execute, but is perpetually bypassed by the scheduler because higher-priority or shorter jobs continuously enter the ready queue (prevalent in SJF, SRTF, and Priority scheduling).  
</p>
<p>
<strong>Aging</strong> is the standard operating system solution: a technique of gradually incrementing the priority of processes waiting in the ready queue over time. For example, if priority ranges from 127 (lowest) to 0 (highest), the OS increases waiting processes' priority by 1 every 15 minutes, guaranteeing that every job eventually achieves top priority and executes.
</p>

<div class="section-header">2.11 Practice Quiz: CPU Scheduling</div>

<div class="quiz-card">
  <div class="quiz-header">Q1: Which of the following scheduling algorithms is provably optimal with respect to minimum average waiting time?</div>
  <ul class="quiz-options">
    <li>(A) First-Come, First-Served (FCFS)</li>
    <li>(B) Shortest Job First (SJF / SRTF)</li>
    <li>(C) Round Robin (RR) with small time quantum</li>
    <li>(D) Priority Scheduling with aging</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Shortest Job First (SJF) schedules the process with the shortest burst time first. Moving a shorter job before a longer job decreases the waiting time of the shorter job by more than it increases the waiting time of the longer job, mathematically guaranteeing minimal average waiting time.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q2: In Round Robin scheduling, what happens when the Time Quantum is chosen to be extremely large?</div>
  <ul class="quiz-options">
    <li>(A) The algorithm degenerates into First-Come, First-Served (FCFS)</li>
    <li>(B) The algorithm degenerates into Shortest Job First (SJF)</li>
    <li>(C) CPU context switching overhead reaches its maximum</li>
    <li>(D) Starvation occurs for interactive processes</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (A)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> If the time quantum $q$ is larger than the burst time of every process in the ready queue, every process runs to completion on its first CPU allocation without preemption, which is identical to FCFS scheduling.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q3: What is the primary cause of the Convoy Effect in operating systems?</div>
  <ul class="quiz-options">
    <li>(A) Frequent context switching in Round Robin</li>
    <li>(B) A long CPU-bound process running in FCFS scheduling holding up many short I/O-bound jobs</li>
    <li>(C) Priority inversion between high and low priority processes</li>
    <li>(D) High dispatch latency in real-time operating systems</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Under non-preemptive FCFS, when a long CPU-bound process monopolizes the CPU, all short I/O-bound processes queue behind it, leaving I/O devices completely idle. Once the long job finishes, the I/O jobs run quickly and wait again, causing low CPU and device utilization.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q4: The time required by the dispatcher to stop one process and start another running is called:</div>
  <ul class="quiz-options">
    <li>(A) Turnaround Time</li>
    <li>(B) Throughput</li>
    <li>(C) Dispatch Latency</li>
    <li>(D) Quantum Interval</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (C)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Dispatch Latency represents the exact hardware and OS overhead required for the dispatcher to save the state of the current process, perform context switching, switch to user mode, and jump to the correct instruction of the newly scheduled process.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q5: Which of the following state transitions is triggered exclusively by the CPU scheduler?</div>
  <ul class="quiz-options">
    <li>(A) Running &rarr; Waiting</li>
    <li>(B) Ready &rarr; Running</li>
    <li>(C) Waiting &rarr; Ready</li>
    <li>(D) Running &rarr; Terminated</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> The Ready &rarr; Running transition occurs when the short-term CPU scheduler selects a process from the ready queue and the dispatcher allocates the CPU core to it. Running &rarr; Waiting is triggered by an I/O request, and Waiting &rarr; Ready is triggered by I/O completion.
  </div>
</div>
"""

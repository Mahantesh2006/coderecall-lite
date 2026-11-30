# Module 1: Basics of Operating Systems

def get_module_1():
    return """
<div class="page-divider"></div>
<div class="chapter-header" id="mod1">1. Basics of Operating Systems</div>

<div class="section-header">1.1 Introduction to Operating Systems</div>
<p>
An <strong>Operating System (OS)</strong> is foundational system software that acts as an intermediary between computer hardware and user applications. It fulfills two primary architectural roles:
</p>
<ul>
  <li><strong>Extended Machine (Hardware Abstraction Layer):</strong> Hides the complex, idiosyncratic low-level hardware interfaces (disk controllers, MMU registers, network PHYs) behind clean, uniform, and abstract primitives such as files, processes, virtual address spaces, and sockets.</li>
  <li><strong>Resource Manager:</strong> Mediates competing requests for limited hardware resources (CPU cores, physical RAM, persistent block storage, network interfaces) to achieve optimal system throughput, fairness, and isolation.</li>
</ul>

<div class="diagram-wrapper">
  <div class="diagram-node node-purple">User Applications (Web Browsers, Editors, Compilers, Shells)</div>
  <div class="diagram-arrow">&darr; System Call Interface (POSIX API, Win32 API) &darr;</div>
  <div class="diagram-node node-blue">Operating System Kernel (Scheduler, Memory Manager, VFS, IPC, Drivers)</div>
  <div class="diagram-arrow">&darr; Privileged Hardware Instructions &darr;</div>
  <div class="diagram-node node-green">Computer Hardware (CPU, MMU, Physical RAM, NVMe/SATA Disks, NIC)</div>
  <div class="diagram-caption">Figure 1.1: Abstract Architectural Layers of Computer System</div>
</div>

<div class="subsection-header">Dual-Mode Operation &amp; Hardware Protection</div>
<p>
To prevent errant user applications from corrupting system memory or monopolizing hardware, CPUs implement hardware-enforced <strong>Dual-Mode Operation</strong> governed by a physical CPU register bit known as the <strong>Mode Bit</strong>:
</p>
<ul>
  <li><strong>User Mode (Mode Bit = 1):</strong> The CPU executes application code. Privileged hardware instructions (such as disabling interrupts, modifying page table registers, or direct I/O port writes) are strictly forbidden. If an instruction in user mode attempts direct hardware access, the CPU traps immediately with a General Protection Fault.</li>
  <li><strong>Kernel Mode / Supervisor Mode (Mode Bit = 0):</strong> The CPU executes operating system kernel code with unrestricted access to the entire physical address space, control registers, and peripheral hardware.</li>
</ul>

<div class="section-header">1.2 Types of OS</div>
<p>
Operating systems have evolved through distinct architectural generations to meet changing hardware capabilities and workload profiles:
</p>
<table>
  <thead>
    <tr>
      <th>Operating System Type</th>
      <th>Architectural Mechanism</th>
      <th>Key Advantages</th>
      <th>Limitations &amp; Trade-offs</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Batch Operating System</strong></td>
      <td>Jobs with similar requirements are batched together on punch cards/magnetic tape and processed sequentially by an operator without direct user interaction.</td>
      <td>High throughput for repetitive, non-interactive batch workloads; minimal human setup idle time.</td>
      <td>Zero interactive debugging; long turnaround times; CPU sits idle during slow mechanical I/O transfers.</td>
    </tr>
    <tr>
      <td><strong>Multiprogramming OS</strong></td>
      <td>Keeps multiple distinct programs loaded in main memory simultaneously. When the active job yields for I/O, the OS switches CPU execution to another ready job.</td>
      <td>Eliminates CPU idling during I/O operations; dramatically improves hardware utilization.</td>
      <td>Requires complex memory protection; no user interaction guarantee; jobs can monopolize CPU if compute-bound.</td>
    </tr>
    <tr>
      <td><strong>Multitasking / Time-Sharing</strong></td>
      <td>CPU time is partitioned into brief time slices (quantums) using periodic hardware clock interrupts (e.g., 10&ndash;100 ms). The CPU rapidly cycles among all active processes.</td>
      <td>Interactive multi-user experience; near-instantaneous response times; illusion of dedicated computer.</td>
      <td>Frequent context-switching overhead; complex CPU scheduling and virtual memory requirements.</td>
    </tr>
    <tr>
      <td><strong>Multiprocessing OS</strong></td>
      <td>Manages multiple physical CPU cores or processors sharing a coherent physical memory bus (Symmetric Multiprocessing &ndash; SMP).</td>
      <td>True hardware parallelism; high throughput; fault tolerance (one core failure does not crash system).</td>
      <td>Complex synchronization and cache coherency protocols (MESI); bus contention at scale.</td>
    </tr>
    <tr>
      <td><strong>Distributed OS (DOS)</strong></td>
      <td>Coordinates multiple autonomous networked computational nodes, presenting them to the user as a unified, coherent uniprocessor system.</td>
      <td>Resource sharing, high availability, horizontal scalability, compute load balancing.</td>
      <td>Network communication latency; complex distributed consensus (Raft/Paxos); partial failure modes.</td>
    </tr>
    <tr>
      <td><strong>Real-Time OS (RTOS)</strong></td>
      <td>Guarantees that computational tasks complete within rigid, mathematically bound temporal deadlines. Categorized into <em>Hard RTOS</em> (deadline miss = catastrophe) and <em>Soft RTOS</em> (deadline miss = degraded quality).</td>
      <td>Deterministic response latency; predictable interrupt service routines; prioritized preemption.</td>
      <td>Reduced overall throughput; minimal support for dynamic multi-tasking; restrictive scheduling algorithms.</td>
    </tr>
    <tr>
      <td><strong>Embedded OS</strong></td>
      <td>Tailored for resource-constrained microcontrollers and appliances (IoT, automotive ECUs, medical implants).</td>
      <td>Extremely compact memory footprint; low power consumption; high reliability.</td>
      <td>Restricted feature set; minimal user interface; fixed hardware target compilation.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">1.3 Kernel in OS</div>
<p>
The <strong>Kernel</strong> is the heart and core software component of the operating system that resides permanently in physical RAM from boot-up to system shutdown. It manages low-level hardware interactions, process lifecycles, memory mappings, and inter-process communication.
</p>

<div class="subsection-header">Kernel Architecture Models</div>
<table>
  <thead>
    <tr>
      <th>Dimension</th>
      <th>Monolithic Kernel</th>
      <th>Microkernel</th>
      <th>Hybrid Kernel</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Architectural Structure</strong></td>
      <td>All operating system services (Process scheduler, VFS, Memory manager, Network stack, Device drivers) run inside a single unified address space in Kernel Mode.</td>
      <td>Only bare essential primitives (low-level scheduling, IPC, basic page mapping) remain in Kernel Mode. File systems, network stacks, and device drivers run in User Mode as isolated servers.</td>
      <td>Combines performance of monolithic design with modularity of microkernel; drivers run in kernel mode while subsystems maintain structured layering.</td>
    </tr>
    <tr>
      <td><strong>Communication Overhead</strong></td>
      <td>Negligible; components communicate via direct C function calls and shared memory pointers.</td>
      <td>High overhead; every service request requires multiple user-to-kernel mode switches and IPC message passing.</td>
      <td>Moderate; optimized IPC and selective direct memory call paths.</td>
    </tr>
    <tr>
      <td><strong>Crash Fault Isolation</strong></td>
      <td>Low; a bug or null pointer dereference in a single third-party device driver can trigger a complete kernel panic (BSOD).</td>
      <td>High; driver crashes terminate only the isolated user-space server process, which the OS restarts automatically.</td>
      <td>Balanced; critical drivers are vetted while user subsystems crash independently.</td>
    </tr>
    <tr>
      <td><strong>Examples</strong></td>
      <td>Linux, FreeBSD, OpenBSD, Traditional UNIX.</td>
      <td>MINIX 3, seL4, QNX Neutrino, GNU Mach.</td>
      <td>Microsoft Windows NT (Kernel), Apple macOS / iOS (XNU Kernel).</td>
    </tr>
  </tbody>
</table>

<div class="section-header">1.4 System Call</div>
<p>
A <strong>System Call</strong> is the programmatic API interface through which an active user-space application requests privileged services from the operating system kernel.
</p>

<div class="subsection-header">System Call Execution Mechanism &amp; Trap Mechanics</div>
<ol>
  <li><strong>Application Invocation:</strong> The application program calls a standard library wrapper function (e.g., POSIX <code>read()</code> or <code>write()</code>).</li>
  <li><strong>Parameter Marshalling:</strong> The wrapper function copies the call parameters into designated CPU registers (e.g., <code>rax</code>, <code>rdi</code>, <code>rsi</code> in x86-64) and loads the unique <em>System Call Number</em> into the accumulator register.</li>
  <li><strong>Software Interrupt / Trap Instruction:</strong> The CPU executes a special machine instruction (e.g., <code>syscall</code> or <code>sysenter</code> on modern x86-64, or <code>int 0x80</code> on legacy x86).</li>
  <li><strong>Hardware Mode Switch:</strong> The CPU hardware automatically switches the Mode Bit from <code>1</code> (User Mode) to <code>0</code> (Kernel Mode), saves the user Program Counter and Stack Pointer, and jumps to the kernel's <em>System Call Dispatcher</em>.</li>
  <li><strong>System Call Table Lookup:</strong> The dispatcher indexes the kernel's <strong>System Call Table</strong> (an array of kernel function pointers) using the requested call number and executes the corresponding service routine.</li>
  <li><strong>Return to User Space:</strong> Upon completion, the return value is placed in a designated register, and the CPU executes <code>sysret</code>, switching the Mode Bit back to <code>1</code> and resuming user code execution.</li>
</ol>

<div class="subsection-header">Categories of System Calls</div>
<ul>
  <li><strong>Process Control:</strong> <code>fork()</code>, <code>execve()</code>, <code>waitpid()</code>, <code>exit()</code>, <code>kill()</code>.</li>
  <li><strong>File Management:</strong> <code>open()</code>, <code>read()</code>, <code>write()</code>, <code>close()</code>, <code>lseek()</code>, <code>unlink()</code>.</li>
  <li><strong>Device Management:</strong> <code>ioctl()</code>, <code>read()</code>, <code>write()</code>.</li>
  <li><strong>Information Maintenance:</strong> <code>getpid()</code>, <code>alarm()</code>, <code>time()</code>, <code>gettimeofday()</code>.</li>
  <li><strong>Communication &amp; Networking:</strong> <code>socket()</code>, <code>bind()</code>, <code>connect()</code>, <code>send()</code>, <code>recv()</code>, <code>pipe()</code>, <code>shmget()</code>.</li>
  <li><strong>Protection &amp; Security:</strong> <code>chmod()</code>, <code>chown()</code>, <code>umask()</code>.</li>
</ul>

<div class="section-header">1.5 System Initialization: What Happens When We Turn On Computer?</div>
<p>
The boot sequence transforms cold, unpowered silicon into a responsive multi-tasking operating environment through eight sequential stages:
</p>

<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-purple">1. Power Good Signal &amp; CPU Reset</div>
    <div class="diagram-arrow">&rarr;</div>
    <div class="diagram-node node-blue">2. BIOS / UEFI Execution</div>
    <div class="diagram-arrow">&rarr;</div>
    <div class="diagram-node node-green">3. POST Hardware Verification</div>
  </div>
  <div class="diagram-arrow">&darr;</div>
  <div class="diagram-row">
    <div class="diagram-node node-amber">6. Kernel Init &amp; Drivers</div>
    <div class="diagram-arrow">&larr;</div>
    <div class="diagram-node node-green">5. Bootloader (GRUB Stage 2)</div>
    <div class="diagram-arrow">&larr;</div>
    <div class="diagram-node node-blue">4. MBR / GPT Stage 1 Boot</div>
  </div>
  <div class="diagram-arrow">&darr;</div>
  <div class="diagram-row">
    <div class="diagram-node node-blue">7. Mount Root File System (/)</div>
    <div class="diagram-arrow">&rarr;</div>
    <div class="diagram-node node-purple">8. Launch Init / systemd (PID 1)</div>
  </div>
  <div class="diagram-caption">Figure 1.2: End-to-End System Booting and Initialization Pipeline</div>
</div>

<ol>
  <li><strong>Power Supply &amp; CPU Reset:</strong> The Power Supply Unit (PSU) stabilizes voltages and asserts the <code>Power Good</code> line. The CPU hardware resets its internal registers and sets the Program Counter to the hardwired reset vector address (e.g., <code>0xFFFF0</code> in x86).</li>
  <li><strong>BIOS / UEFI Firmware Execution:</strong> The CPU begins executing firmware instructions stored in non-volatile ROM/Flash memory. Modern systems run the <strong>Unified Extensible Firmware Interface (UEFI)</strong>, providing 64-bit addressing and secure boot.</li>
  <li><strong>Power-On Self-Test (POST):</strong> The firmware queries and validates essential system hardware components: CPU registers, RAM integrity, keyboard controller, PCI express buses, and attached storage devices. If critical hardware fails, the firmware emits beep codes.</li>
  <li><strong>Boot Device Selection &amp; MBR/GPT Reading:</strong> The firmware consults its CMOS boot order list (NVMe SSD, SATA HDD, USB drive). It reads Sector 0 (the 512-byte <strong>Master Boot Record &ndash; MBR</strong>) or locates the <strong>EFI System Partition (ESP)</strong> on a GUID Partition Table (GPT) formatted drive.</li>
  <li><strong>Bootloader Execution (e.g., GRUB):</strong> The Stage-1 boot code transfers control to a robust Stage-2 bootloader (such as <strong>GRUB 2</strong>). GRUB displays the operating system selection menu, loads the selected kernel binary (<code>vmlinuz</code>) and the initial RAM disk (<code>initramfs</code>) into physical RAM, and transfers CPU execution to the kernel entry point.</li>
  <li><strong>Kernel Initialization:</strong> The kernel decompresses itself in RAM, initializes core data structures (Page Tables, Interrupt Descriptor Table &ndash; IDT, Process Tables), probes hardware devices, initializes CPU scheduler clocks, and mounts <code>initramfs</code> to load essential storage drivers.</li>
  <li><strong>Mounting Root Filesystem:</strong> The kernel remounts the persistent physical storage device as the real root filesystem (<code>/</code>) in read-only mode, performs file system consistency checks (fsck), and remounts it in read-write mode.</li>
  <li><strong>User Space Spawning (PID 1):</strong> The kernel creates the very first user-space process: <code>/sbin/init</code> (or modern <code>systemd</code>) with <strong>Process ID 1 (PID 1)</strong>. PID 1 spawns background system daemons (logging, networking, audio), initializes user shells, and displays the login prompt.</li>
</ol>

<div class="subsection-header">POSIX System Calls: Process Creation and Management in C</div>
<p>
The following program demonstrates the classic POSIX system call workflow: duplicating a process image with <code>fork()</code>, overlaying a new binary using <code>execvp()</code>, and synchronizing termination with <code>wait()</code>.
</p>

<div class="code-container">
  <div class="code-title">posix_system_calls.c &bull; fork(), execvp(), and wait() Pipeline</div>
  <pre class="code-block">
#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;unistd.h&gt;
#include &lt;sys/types.h&gt;
#include &lt;sys/wait.h&gt;

int main(void) {
    pid_t pid;
    int status;

    printf("[Parent] Initializing process. PID: %d\\n", getpid());

    /* fork() creates an exact duplicate child process */
    pid = fork();

    if (pid &lt; 0) {
        /* System call failure */
        perror("fork failed");
        exit(EXIT_FAILURE);
    } 
    else if (pid == 0) {
        /* Child Process Branch (fork returns 0 in child) */
        printf("[Child] Running child process. PID: %d, Parent PID: %d\\n", 
               getpid(), getppid());

        char *args[] = {"ls", "-l", NULL};

        printf("[Child] Overlaying process image with execvp('ls')...\\n");
        execvp(args[0], args);

        /* execvp returns ONLY if an error occurred */
        perror("execvp execution failed");
        exit(EXIT_FAILURE);
    } 
    else {
        /* Parent Process Branch (fork returns child's PID to parent) */
        printf("[Parent] Spawned child PID: %d. Waiting for termination...\\n", pid);

        /* wait() blocks parent until child terminates */
        pid_t child_pid = wait(&amp;status);

        if (WIFEXITED(status)) {
            printf("[Parent] Child %d terminated normally with exit status: %d\\n", 
                   child_pid, WEXITSTATUS(status));
        } else {
            printf("[Parent] Child %d terminated abnormally.\\n", child_pid);
        }
    }

    printf("[Parent] Program completed successfully.\\n");
    return 0;
}
  </pre>
  <div class="output-box">
[Parent] Initializing process. PID: 4012
[Parent] Spawned child PID: 4013. Waiting for termination...
[Child] Running child process. PID: 4013, Parent PID: 4012
[Child] Overlaying process image with execvp('ls')...
total 16
-rw-r--r-- 1 vinne users 1240 Oct 06 18:30 main.c
-rwxr-xr-x 1 vinne users 8920 Oct 06 18:31 a.out
[Parent] Child 4013 terminated normally with exit status: 0
[Parent] Program completed successfully.
  </div>
  <div class="explanation-box">
    <strong>Line-by-Line Code Breakdown:</strong><br>
    &bull; <code>fork()</code> issues a trap instruction to the kernel, which clones the caller's virtual memory, file descriptor table, and registers. In the child process, <code>fork()</code> returns <code>0</code>; in the parent process, it returns the newly created child's PID.<br>
    &bull; <code>execvp()</code> releases the child's existing address space and loads the executable binary (<code>/bin/ls</code>) into memory, preserving PID and open file descriptors.<br>
    &bull; <code>wait(&status)</code> suspends the parent process until the child exits, capturing its termination status and preventing the child from becoming a permanent Zombie.
  </div>
</div>
"""

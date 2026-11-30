# Script to generate comprehensive Operating Systems Study Notes in Markdown
import os

def create_os_markdown():
    output_path = r"c:\Users\vinne\Documents\CodeRecall\docs\OPERATING_SYSTEMS_NOTES.md"
    
    sections = []
    
    # Header & Metadata
    sections.append("""# Complete Operating Systems (OS) Master Study Notes
> **Reference Curriculum:** [GeeksforGeeks Operating Systems Tutorial Hub](https://www.geeksforgeeks.org/operating-systems/operating-systems/)  
> **Topic Coverage:** OS Architecture & Foundations, Dual-Mode Operations, System Calls, Process Lifecycle & Control Blocks (PCB), CPU Scheduling Algorithms & Formulas, Inter-Process Communication (IPC), Concurrency & Race Conditions, Critical Section Solutions (Peterson's, Dekker's, Bakery), Hardware Primitives, Semaphores & Mutexes, Classic Synchronization Problems, Deadlock Prevention, Avoidance (Banker's Algorithm), Detection & Recovery, Multithreading & Concurrency Models, Memory Management (Contiguous, Paging, Segmentation, TLB, Multilevel), Virtual Memory & Page Replacement Algorithms, Thrashing, File Systems & Inodes, Directory Structures, Allocation Methods, Disk Storage Architecture, Disk Scheduling Algorithms, RAID Levels, Protection & Security, and Top Interview FAQs.

---

## Table of Contents
1. [Module 1: Introduction to Operating Systems & Architecture](#module-1-introduction-to-operating-systems--architecture)
   - [What is an Operating System? Core Roles & Abstract Architecture](#what-is-an-operating-system)
   - [Evolution & Types of Operating Systems](#evolution--types-of-operating-systems)
   - [Dual-Mode Operations & Hardware Protection](#dual-mode-operations--hardware-protection)
   - [System Calls & Trap Mechanics](#system-calls--trap-mechanics)
   - [System Booting Sequence & Initialization](#system-booting-sequence--initialization)
   - [Kernel Architectures: Monolithic vs Microkernel vs Hybrid](#kernel-architectures)
2. [Module 2: Process Management & CPU Scheduling](#module-2-process-management--cpu-scheduling)
   - [Process Concept & Memory Layout](#process-concept--memory-layout)
   - [Process Control Block (PCB) & Context Switching](#process-control-block-pcb--context-switching)
   - [Process States & Complete Lifecycle Transitions](#process-states--lifecycle)
   - [Process Operations: Creation, Forking, Zombie, Orphan & Daemon](#process-operations)
   - [Process Schedulers: Long-Term, Short-Term & Medium-Term](#process-schedulers)
   - [CPU Scheduling Criteria & Mathematical Formulas](#cpu-scheduling-criteria)
   - [CPU Scheduling Algorithms (FCFS, SJF, SRTF, Priority, Round Robin, MLQ, MLFQ)](#cpu-scheduling-algorithms)
   - [Preemptive vs Non-Preemptive Scheduling Comparison](#preemptive-vs-non-preemptive-scheduling)
3. [Module 3: Inter-Process Communication & Synchronization](#module-3-inter-process-communication--synchronization)
   - [Inter-Process Communication (IPC): Shared Memory vs Message Passing](#inter-process-communication-ipc)
   - [Concurrency, Critical Section Problem & 3 Mandatory Criteria](#critical-section-problem)
   - [Software Solutions: Lock Variables, Strict Alternation & Peterson's Algorithm](#software-synchronization-solutions)
   - [Hardware Synchronization: TestAndSet (TSL) & CompareAndSwap (CAS)](#hardware-synchronization)
   - [Synchronization Primitives: Mutex vs Semaphores (Binary & Counting)](#synchronization-primitives)
   - [Monitors & Condition Variables](#monitors--condition-variables)
   - [Priority Inversion & Priority Inheritance Protocol](#priority-inversion)
   - [Classic IPC Problems: Producer-Consumer, Readers-Writers, Dining Philosophers](#classic-ipc-problems)
4. [Module 4: Deadlocks in Operating Systems](#module-4-deadlocks-in-operating-systems)
   - [System Model & Resource Allocation Graph (RAG)](#system-model--resource-allocation-graph)
   - [The 4 Coffman Necessary Conditions for Deadlock](#the-4-coffman-conditions)
   - [Deadlock Handling Strategies Overview](#deadlock-handling-strategies)
   - [Deadlock Prevention (Breaking the 4 Conditions)](#deadlock-prevention)
   - [Deadlock Avoidance & Banker's Algorithm (Safety & Request Algorithms)](#deadlock-avoidance--bankers-algorithm)
   - [Deadlock Detection & Recovery Strategies](#deadlock-detection--recovery)
   - [Deadlock vs Starvation vs Livelock](#deadlock-vs-starvation-vs-livelock)
5. [Module 5: Multithreading & Concurrency Models](#module-5-multithreading--concurrency-models)
   - [Thread Concept & Lightweight Process (LWP)](#thread-concept)
   - [Thread Memory Layout: Shared vs Independent Elements](#thread-memory-layout)
   - [User-Level Threads (ULT) vs Kernel-Level Threads (KLT)](#ult-vs-klt)
   - [Multithreading Models: Many-to-One, One-to-One, Many-to-Many](#multithreading-models)
   - [Concurrency vs Parallelism & Amdahl's Law](#concurrency-vs-parallelism--amdahls-law)
6. [Module 6: Memory Management & Virtual Memory](#module-6-memory-management--virtual-memory)
   - [Memory Hierarchy & Address Spaces (Logical vs Physical)](#memory-hierarchy--address-spaces)
   - [Contiguous Memory Allocation: Fixed (MFT) vs Dynamic (MVT) Partitioning](#contiguous-memory-allocation)
   - [Partition Allocation Strategies: First Fit, Best Fit, Worst Fit, Next Fit](#allocation-strategies)
   - [Non-Contiguous Allocation: Paging & Address Translation](#paging--address-translation)
   - [Translation Lookaside Buffer (TLB) & Effective Memory Access Time (EMAT)](#tlb--emat)
   - [Multilevel Paging & Inverted Page Tables](#multilevel-paging)
   - [Segmentation & Segmented Paging](#segmentation)
   - [Virtual Memory, Demand Paging & Page Fault Handling](#virtual-memory--demand-paging)
   - [Page Replacement Algorithms (FIFO, Belady's Anomaly, Optimal, LRU, Clock)](#page-replacement-algorithms)
   - [Thrashing, Working Set Model & Page Fault Frequency](#thrashing--working-set-model)
7. [Module 7: Storage Systems & File Management](#module-7-storage-systems--file-management)
   - [File Concept, Attributes, Operations & Access Methods](#file-concept--access-methods)
   - [Directory Structures (Single, Two-Level, Tree, Acyclic Graph)](#directory-structures)
   - [File Allocation Methods: Contiguous, Linked & Indexed (UNIX Inode)](#file-allocation-methods)
   - [Free Space Management: Bit Vectors, Linked Lists, Grouping, Counting](#free-space-management)
   - [Magnetic Disk Physical Architecture & Access Latency Components](#disk-physical-architecture)
   - [Disk Scheduling Algorithms (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK)](#disk-scheduling-algorithms)
   - [I/O Techniques: Programmed, Interrupt-Driven, DMA, Spooling vs Buffering](#io-systems--techniques)
   - [RAID Architectures (RAID 0, 1, 5, 6, 10)](#raid-architectures)
8. [Module 8: System Protection, Security & Virtualization](#module-8-system-protection-security--virtualization)
   - [Protection Domains & Access Matrix (ACL vs Capability List)](#protection-domains--access-matrix)
   - [Protection Rings & Dual-Mode Isolation](#protection-rings)
   - [Hypervisors (Type 1 vs Type 2) & Virtual Machines vs Containers](#hypervisors--virtualization)
9. [Module 9: Formulas Master Cheat Sheet & Top 25 Interview Questions](#module-9-formulas-master-cheat-sheet--top-25-interview-questions)
   - [Comprehensive Mathematical & Metric Formulas Summary](#formulas-summary)
   - [Algorithm Comparison Master Tables](#algorithm-comparison-tables)
   - [Top 25 Technical Interview Questions & High-Scoring Answers](#top-25-interview-questions)
""")

    # Module 1
    sections.append("""---

## Module 1: Introduction to Operating Systems & Architecture

### What is an Operating System?
An **Operating System (OS)** is system software that acts as an intermediary between computer hardware and the application programs/users. It provides an environment in which a user can execute programs conveniently and efficiently.

```mermaid
graph TD
    User["Users & Application Software"]
    Shell["User Interface (CLI / GUI / Shell)"]
    SysCall["System Call Interface"]
    Kernel["Operating System Kernel (Core Engine)"]
    HW["Hardware (CPU, Memory, Disks, Devices)"]
    
    User --> Shell
    User --> SysCall
    Shell --> SysCall
    SysCall --> Kernel
    Kernel --> HW
```

#### The Primary Roles of an Operating System:
1. **Resource Allocator:** Manages hardware resources (CPU time, memory space, file storage space, I/O devices) and allocates them fairly and efficiently among conflicting requests.
2. **Control Program:** Controls program execution to prevent errors and improper use of the computer, particularly safeguarding I/O devices.
3. **Extended Machine / Abstract Platform:** Hides messy hardware details (registers, interrupts, disk sectors) behind clean, uniform high-level abstractions (files, processes, sockets).

---

### Evolution & Types of Operating Systems

| OS Architecture Type | Primary Mechanism | Advantages | Trade-offs & Limitations | Real-World Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Batch Processing** | Groups similar jobs together into batches without user interaction. Operated by a human operator. | High CPU utilization for repetitive batch computations. | No interactive debugging; turnaround time is long; CPU idle during I/O. | IBM OS/360, Early Mainframes |
| **Multiprogramming** | Keeps multiple jobs in memory concurrently. When one job waits for I/O, CPU switches to another. | Drastically increases CPU utilization; prevents CPU idling. | No user interaction during run; requires memory management and CPU scheduling. | IBM MVS, OS/390 |
| **Time-Sharing / Multitasking** | CPU switches rapidly between jobs using fixed time-slices (quantum), providing an interactive response. | Multiple users share system concurrently; immediate feedback; high user productivity. | Complex process synchronization, context switching overhead, virtual memory required. | UNIX, Linux, macOS, Windows |
| **Real-Time Systems (RTOS)** | Guarantees deterministic task execution within strictly bounded deadlines. | Ultra-low latency, predictable task dispatching, mission-critical safety. | Sub-optimal overall throughput, limited application compatibility. | VxWorks, FreeRTOS, QNX |
| **Distributed Systems** | Loosely coupled autonomous computers communicating over networks, appearing as a single system. | Resource sharing, load balancing, high fault tolerance, horizontal scaling. | Network latency, complex distributed consensus, split-brain failure handling. | Apache Hadoop, Google Fuchsia, Plan 9 |
| **Clustered Systems** | Tightly coupled independent physical nodes sharing common storage (SAN/NAS). | High availability (HA), fault failover, parallel compute performance. | Complex cluster heartbeat management, distributed lock managers (DLM). | Microsoft Cluster Service (MSCS), Oracle RAC |
| **Embedded Systems** | Minimalist OS running on microcontrollers with constrained memory, power, and compute. | Extremely lightweight, highly power-efficient, instant boot. | Fixed functionality, zero or limited user interface, restricted updates. | Contiki, Zephyr, Android Automotive |

#### Real-Time Systems: Hard vs Soft Real-Time
- **Hard Real-Time Systems:** Missing a single deadline causes total system catastrophe or loss of life (e.g., Pacemakers, Airbag deployment, Nuclear reactor control, Aircraft flight avionics). Secondary storage is minimized or absent; memory is static.
- **Soft Real-Time Systems:** Missing a deadline causes service quality degradation but not total failure (e.g., Live video streaming, Online gaming, VoIP). Critical real-time tasks receive priority over non-real-time tasks.

---

### Dual-Mode Operations & Hardware Protection

To ensure the OS maintains absolute control and prevents rogue user applications from destabilizing the machine or corrupting other applications, CPUs provide hardware-level privilege separation:

```mermaid
graph LR
    subgraph UserSpace["User Space (Mode Bit = 1)"]
        UserApp["User Application"]
    end
    subgraph KernelSpace["Kernel Space (Mode Bit = 0)"]
        SysHandler["System Call Handler"]
        CoreOS["OS Kernel Services"]
    end
    
    UserApp -- "System Call (Trap / SW Interrupt)" --> SysHandler
    SysHandler --> CoreOS
    CoreOS -- "Return from Trap (Reset Mode Bit to 1)" --> UserApp
```

1. **User Mode (Mode Bit = 1):**
   - The CPU executes user code.
   - Access to privileged hardware instructions (direct I/O, disabling interrupts, modifying page tables) is strictly prohibited.
   - Attempting to execute a privileged instruction causes the CPU to fire a hardware exception (trap).
2. **Kernel Mode / Supervisor Mode / Privileged Mode (Mode Bit = 0):**
   - The CPU executes operating system kernel code.
   - Complete unrestricted access to all machine instructions, hardware registers, device controllers, and physical memory.

#### Mode Switching Flow:
1. Application initiates a system call or hardware timer interrupt fires.
2. The CPU saves user program counter and registers onto the kernel stack.
3. The hardware flips the **Mode Bit from 1 to 0**.
4. The CPU jumps to the predefined interrupt vector address pointing into the OS kernel.
5. The kernel executes the privileged request.
6. The kernel executes a privileged instruction (e.g., `sysret` or `iret`), which restores user context and resets the **Mode Bit from 0 to 1**.

---

### System Calls & Trap Mechanics

A **System Call** is the programmatic interface provided by the operating system kernel to user-level applications for requesting privileged hardware and system services.

#### Parameter Passing Techniques in System Calls:
1. **Pass in CPU Registers:** Fast and direct. Limited by the number of hardware registers available.
2. **Block or Table in Memory:** Parameters are placed in a memory block, and the memory address of the block is passed in a register (used by Linux and modern UNIX when parameters exceed register limits).
3. **Pushed onto the Stack:** Parameters are pushed onto the program stack by the calling program and popped off by the OS kernel.

#### Primary Categories of System Calls:
```
System Calls
 ├── Process Control: fork(), exec(), wait(), exit(), abort(), getpid()
 ├── File Management: open(), read(), write(), close(), unlink(), stat()
 ├── Device Management: ioctl(), read(), write(), select(), poll()
 ├── Information Maintenance: gettimeofday(), alarm(), sleep(), time()
 ├── Communications: socket(), bind(), connect(), accept(), send(), recv(), pipe(), shmget()
 └── Protection & Security: chmod(), chown(), umask(), getuid(), setuid()
```

---

### System Booting Sequence & Initialization

The bootstrap process transitions the physical computer from a cold, unpowered state into a fully operational interactive operating system:

1. **Power-On & Reset Vector:** Power supply stabilizes; CPU reset line initializes the Program Counter (PC) to execute instructions at a fixed ROM/Flash memory address (`0xFFFF0` on x86).
2. **POST (Power-On Self-Test):** The BIOS (Basic Input/Output System) or modern UEFI (Unified Extensible Firmware Interface) tests memory, keyboard, display controllers, and bus interfaces.
3. **Locating Boot Device:** Firmware reads the boot priority list (NVMe, SSD, HDD, USB, PXE Network).
4. **MBR / GPT Execution (Stage 1 Bootloader):**
   - **MBR (Master Boot Record):** Sector 0 of the disk (512 bytes). Contains 446 bytes of bootstrap code, 64 bytes of partition table (max 4 primary partitions, 2 TB disk limit), and the `0x55AA` signature.
   - **GPT (GUID Partition Table):** Modern standard. Supports 128 partitions, 18 Exabytes disk capacity, and cyclic redundancy checks (CRC32).
5. **Stage 2 Bootloader (GRUB2 / Windows Boot Manager):**
   - Located in the boot partition file system (`/boot/grub`).
   - Loads OS kernel binaries (`vmlinuz`) and initial RAM disk (`initrd` / `initramfs`) into main memory.
   - Switches the CPU from 16-bit Real Mode into 32-bit Protected Mode or 64-bit Long Mode.
6. **Kernel Initialization:**
   - Uncompresses kernel image.
   - Initializes hardware drivers, virtual memory management (paging tables), and interrupt descriptor tables (IDT).
   - Mounts the root file system (`/`).
7. **Spawning PID 1 (Init / systemd):**
   - Kernel spawns the first user-space process (`/sbin/init` or `systemd`) with Process ID = 1.
   - `systemd` launches background daemons, logging engines, networking services, and graphical display managers (`gdm`/`login`).

---

### Kernel Architectures

```mermaid
graph TD
    subgraph Monolithic["Monolithic Kernel (Linux, BSD)"]
        M_App["User Apps"]
        M_Core["Single Kernel Space: VFS + Drivers + Network Stack + IPC + Scheduler + Memory"]
        M_HW["Hardware"]
        M_App --> M_Core --> M_HW
    end
    subgraph Microkernel["Microkernel (Mach, QNX, Minix)"]
        MK_App["User Apps"]
        MK_Servers["User-Space Servers: File System, Network, Device Drivers"]
        MK_Core["Minimal Kernel Space: IPC, Low-Level Sched, Basic Paging"]
        MK_HW["Hardware"]
        MK_App --> MK_Servers
        MK_Servers <--> MK_Core
        MK_Core --> MK_HW
    end
```

| Architecture | Structural Design | Advantages | Disadvantages | Representative OS |
| :--- | :--- | :--- | :--- | :--- |
| **Monolithic Kernel** | Entire OS (scheduler, memory manager, file systems, device drivers, network stack) runs inside a single address space in kernel mode. | Maximum execution speed; zero IPC overhead between OS subsystems; direct function calls. | Crash in a third-party driver panics entire OS; huge codebase; poor modular security. | Linux, FreeBSD, Traditional UNIX |
| **Microkernel** | Strips kernel down to the absolute bare minimum (IPC, low-level scheduling, basic address translation). File systems, drivers, and network run in user mode. | High fault isolation; driver crashes do not crash OS; highly extensible and secure. | Substantial performance overhead due to constant context switches and message passing (IPC). | QNX, Minix 3, Mach, L4 |
| **Hybrid Kernel** | Combines monolithic speed with microkernel modularity. Drivers and some services run in kernel space for speed, but follow structured message interfaces. | Great balance of desktop/workstation responsiveness, device support, and developer abstractions. | Retains risk of kernel crash from internal driver failures; complex internal architecture. | Windows NT (10/11), macOS (XNU), iOS |
| **Exokernel** | Kernel performs zero hardware virtualization. Allocates raw physical resources directly to application-specific Library OSes (LibOS). | Extreme custom application optimization; near bare-metal hardware utilization. | Complex application development; non-standard driver architectures. | MIT Nemesis, Aegis |
""")

    # Module 2
    sections.append("""---

## Module 2: Process Management & CPU Scheduling

### Process Concept & Memory Layout
A **Program** is a passive entity stored on secondary storage (e.g., an executable binary file `app.exe`).  
A **Process** is an active entity—a program in execution loaded into physical memory with an allocated program counter, stack, registers, and resources.

#### Memory Layout of a Process:
```
  High Memory Address (0xFFFFFFFF)
  ┌────────────────────────────────────────────────────────┐
  │ Stack (grows downwards ↓)                              │
  │ Function parameters, local variables, return addresses │
  ├────────────────────────────────────────────────────────┤
  │                      ↓ Free Space ↓                    │
  ├────────────────────────────────────────────────────────┤
  │                      ↑ Free Space ↑                    │
  ├────────────────────────────────────────────────────────┤
  │ Heap (grows upwards ↑)                                 │
  │ Dynamically allocated memory via malloc(), new()       │
  ├────────────────────────────────────────────────────────┤
  │ BSS Segment (Uninitialized Data)                       │
  │ Global and static variables initialized to zero by OS  │
  ├────────────────────────────────────────────────────────┤
  │ Data Segment (Initialized Data)                        │
  │ Global and static variables explicitly initialized     │
  ├────────────────────────────────────────────────────────┤
  │ Text / Code Segment (Read-Only)                        │
  │ Compiled machine instructions                          │
  └────────────────────────────────────────────────────────┘
  Low Memory Address (0x00000000)
```

---

### Process Control Block (PCB) & Context Switching

The **Process Control Block (PCB)** (also known as the Task Struct in Linux) is the kernel's primary data structure storing all metadata for an active process:

- **Process Identifier (PID):** Unique integer identifying the process.
- **Process State:** Current status (New, Ready, Running, Waiting, Terminated).
- **Program Counter (PC):** Memory address of the next instruction to execute.
- **CPU Registers:** Accumulator, index registers, stack pointers, general-purpose registers.
- **CPU Scheduling Information:** Process priority, pointers to scheduling queues.
- **Memory Management Information:** Page tables, segment tables, base and limit registers.
- **Accounting Information:** CPU execution time used, clock time elapsed, time limits.
- **I/O Status Information:** List of open file descriptors, allocated I/O devices.

#### Context Switching:
A **Context Switch** is the mechanism of saving the state of the currently running process (to its PCB) and restoring the state of another scheduled process (from its PCB) onto the CPU registers.

```mermaid
graph TD
    P1_Run["Process P1 Running"]
    Interrupt["Interrupt or System Call"]
    SaveP1["Save P1 State into PCB1"]
    Sched["Scheduler selects Process P2"]
    ReloadP2["Reload P2 State from PCB2"]
    P2_Run["Process P2 Running"]
    
    P1_Run --> Interrupt --> SaveP1 --> Sched --> ReloadP2 --> P2_Run
```

> [!IMPORTANT]
> **Context Switch Overhead:** Context switching time is **pure computational overhead** because the CPU performs zero useful user work during the transition. Modern OS context switches take between 1 to 10 microseconds, influenced heavily by cache misses (cold cache after flush) and Translation Lookaside Buffer (TLB) invalidation.

---

### Process States & Lifecycle

```mermaid
stateDiagram-v2
    [*] --> New: Process Created
    New --> Ready: Admitted by Long-Term Scheduler
    Ready --> Running: Dispatched by Short-Term Scheduler
    Running --> Ready: Timer Interrupt (Preemption)
    Running --> Waiting: I/O or Event Wait
    Waiting --> Ready: I/O Completion or Event Occurs
    Running --> Terminated: Exit()
    Terminated --> [*]
    
    Waiting --> SuspendedWait: Out of RAM (Swapped to Disk)
    SuspendedWait --> SuspendedReady: Event Occurs on Disk
    SuspendedReady --> Ready: Swapped back into RAM
```

1. **New:** The process is being created and its PCB initialized.
2. **Ready:** The process is residing in RAM, waiting to be allocated CPU time by the scheduler.
3. **Running:** Instructions are actively being executed on the CPU core.
4. **Waiting (Blocked):** The process cannot execute until an external event (I/O completion, signal, lock release) occurs.
5. **Terminated:** The process has finished execution; its resources are freed, but its termination exit code remains in the Process Table until reaped by its parent.
6. **Suspended Ready / Suspended Blocked:** When physical RAM is exhausted, medium-term schedulers swap inactive processes to secondary disk backing store.

---

### Process Operations

#### Creation via `fork()` and `exec()`:
- `fork()`: Creates an exact duplicate child process. Returns `0` to the child process and the child's `PID` to the parent process. Modern OS kernels utilize **Copy-On-Write (COW)**: parent and child share the same physical memory pages in read-only mode until one attempts a write, minimizing duplication cost.
- `exec()`: Overwrites the current process's address space with a completely new executable binary image.
- `wait()`: Suspends the parent process until one of its child processes terminates.

#### Zombie vs Orphan vs Daemon:
- **Zombie Process:** A child process that has completed execution (`exit()`), but its parent has not yet called `wait()`. Its entry remains in the kernel Process Table to store its exit status code. Consumes process table slots.
- **Orphan Process:** A child process whose parent process terminated before calling `wait()`. The operating system automatically re-parents the orphan process to **PID 1 (init / systemd)**, which periodically reaps terminated children.
- **Daemon Process:** A long-running background process detached from any controlling terminal, designed to handle periodic system tasks (e.g., `sshd`, `cron`, `syslogd`).

---

### Process Schedulers

| Scheduler Type | Nickname | Invocation Frequency | Operational Role & Goal |
| :--- | :--- | :--- | :--- |
| **Long-Term Scheduler (LTS)** | Job Scheduler | Seconds to Minutes (Infrequent) | Selects jobs from disk job pool and loads them into RAM ready queue. **Controls the Degree of Multiprogramming**. Maintains healthy mix of CPU-bound and I/O-bound processes. (Absent in pure desktop time-sharing OS). |
| **Short-Term Scheduler (STS)** | CPU Scheduler | Milliseconds (Very Frequent) | Selects an executable process from RAM ready queue and allocates CPU core. Must be blazingly fast ($< 100\,\mu s$). |
| **Medium-Term Scheduler (MTS)** | Swapper | Intermediate (Seconds) | Removes processes from RAM to disk swap space during memory overcommitment, reducing degree of multiprogramming. Swaps them back when RAM frees up. |

#### Dispatcher vs Scheduler:
- **Scheduler:** The algorithm that *selects* which process runs next from the ready queue.
- **Dispatcher:** The low-level module that *gives control* of the CPU to the process selected by the scheduler. Responsibilities:
  1. Switching context.
  2. Switching to User Mode.
  3. Jumping to the proper instruction location in the user program.
- **Dispatch Latency:** The exact elapsed time required for the dispatcher to stop one process and start another.

---

### CPU Scheduling Criteria

- **Arrival Time ($AT$):** Time at which the process enters the Ready Queue.
- **Burst Time ($BT$):** Total duration of CPU execution time required by the process.
- **Completion Time ($CT$):** Exact time instance when the process completes execution.
- **Turnaround Time ($TAT$):** Total time spent by process from arrival to termination.
  $$\mathbf{TAT = CT - AT}$$
- **Waiting Time ($WT$):** Total time spent waiting in the ready queue.
  $$\mathbf{WT = TAT - BT}$$
- **Response Time ($RT$):** Time elapsed between process arrival and the *first* time it receives the CPU.
  $$\mathbf{RT = \text{First CPU Allocation Time} - AT}$$
- **Throughput:** Number of processes completed per unit time.
- **CPU Utilization:** Percentage of time CPU is actively executing user/kernel processes (Goal: 40% to 90%).

---

### CPU Scheduling Algorithms

#### 1. First-Come, First-Served (FCFS)
- **Nature:** Non-preemptive.
- **Mechanism:** Processes are executed in the exact order of arrival in a standard FIFO queue.
- **Flaw: The Convoy Effect:** If a heavy CPU-bound process with large burst time arrives first, all subsequent short I/O-bound processes are blocked waiting behind it, causing dismal CPU and device utilization.

#### 2. Shortest Job First (SJF) & Shortest Remaining Time First (SRTF)
- **Non-Preemptive SJF:** Selects the process with the shortest CPU burst time.
- **Preemptive SJF (SRTF):** When a new process arrives with a burst time less than the remaining execution time of the currently running process, the current process is preempted.
- **Optimality:** SJF/SRTF is **provably optimal** for minimizing Average Waiting Time.
- **Practical Limitation:** Cannot be implemented in pure general-purpose OS because burst times of future processes cannot be known in advance.
- **Approximation Technique:** Predicted using **Exponential Smoothing**:
  $$\tau_{n+1} = \alpha t_n + (1 - \alpha) \tau_n$$
  where $t_n$ is actual $n$-th burst, $\tau_n$ is historical estimate, and $0 \le \alpha \le 1$.

#### 3. Priority Scheduling
- **Nature:** Can be Preemptive or Non-Preemptive.
- **Mechanism:** Each process is assigned an integer priority. CPU is allocated to the process with highest priority (conventionally lowest integer = highest priority).
- **Flaw: Starvation (Indefinite Blocking):** Low-priority processes may wait forever if high-priority processes continually enter the system.
- **Solution: Aging:** A technique of gradually incrementing the priority of processes waiting in the ready queue over time (e.g., increase priority by 1 every 15 minutes).

#### 4. Round Robin (RR)
- **Nature:** Preemptive. Designed specifically for time-sharing systems.
- **Mechanism:** Ready queue is treated as a circular FIFO queue. Each process runs for a small time slice called a **Time Quantum ($q$)** (typically 10–100 ms). If it does not finish within $q$, it is preempted and appended to the tail of the ready queue.
- **Quantum Trade-offs:**
  - If $q \to \infty$: RR degenerates into **FCFS**.
  - If $q$ is extremely small: High context switching overhead thrashing the CPU.
  - **Rule of Thumb:** 80% of CPU bursts should be shorter than the time quantum $q$.

#### 5. Multilevel Queue (MLQ) & Multilevel Feedback Queue (MLFQ)
- **Multilevel Queue (MLQ):** Partitions ready queue into permanently separated queues based on process type (e.g., System Processes, Interactive Foreground, Batch Background). Each queue has its own scheduling algorithm. High-priority queues have absolute priority or fixed time-slice percentages.
- **Multilevel Feedback Queue (MLFQ):** The gold standard of general-purpose OS schedulers. Allows processes to dynamically move between queues based on observed execution behavior:
  - New processes enter top queue with smallest quantum (favors interactive I/O-bound tasks).
  - Processes consuming full quantum are demoted to lower queues with larger quantums.
  - Periodic aging boosts starved processes back to top queues.

---

### Preemptive vs Non-Preemptive Scheduling

| Metric / Attribute | Preemptive Scheduling | Non-Preemptive Scheduling |
| :--- | :--- | :--- |
| **Basic Concept** | CPU can be forcibly taken away from a running process before its burst finishes. | Once allocated the CPU, the process holds it until it voluntary terminates or yields for I/O. |
| **State Transition** | Running $\to$ Ready, or Running $\to$ Waiting. | Only Running $\to$ Waiting, or Running $\to$ Terminated. |
| **Context Switch Overhead** | High due to frequent preemptions and context restores. | Low; minimal context switches. |
| **System Responsiveness** | Excellent; high interactivity for desktop, server, and real-time. | Poor; short jobs can get trapped behind long batch jobs. |
| **Data Integrity Risk** | High; requires robust synchronization locks on shared data structures. | Low; shared variables are rarely interrupted during execution. |
| **Representative Algorithms** | SRTF, Round Robin, Preemptive Priority, MLFQ. | FCFS, Non-preemptive SJF, Non-preemptive Priority. |
""")

    # Module 3
    sections.append("""---

## Module 3: Inter-Process Communication & Synchronization

### Inter-Process Communication (IPC)
Processes executing concurrently may be either **Independent** (cannot affect or be affected by other processes) or **Cooperating** (share data or state). Cooperating processes require IPC mechanisms:

```mermaid
graph TD
    subgraph SharedMemory["Shared Memory Model"]
        P1["Process A"] <--> Region["Shared Memory Segment in RAM"] <--> P2["Process B"]
    end
    subgraph MessagePassing["Message Passing Model"]
        PA["Process A"] -- "send(msg)" --> KernelQ["OS Kernel Queue / Pipe"] -- "receive(msg)" --> PB["Process B"]
    end
```

| Dimension | Shared Memory IPC | Message Passing IPC |
| :--- | :--- | :--- |
| **Mechanism** | OS maps an identical physical RAM region into the virtual address spaces of both processes. | Explicit OS system calls (`send()`, `receive()`) routing through kernel buffers. |
| **Speed** | Blazingly fast; runs at memory bus speed without kernel intervention after setup. | Slower; requires mode switches into kernel space and multiple memory copies. |
| **Synchronization** | Application programmers must explicitly handle mutual exclusion (mutexes, semaphores). | Built-in synchronization managed automatically by the kernel. |
| **Distributed Systems** | Difficult across network boundaries (requires distributed shared memory). | Naturally extends to networks via sockets and Remote Procedure Calls (RPC). |

---

### Critical Section Problem & 3 Mandatory Criteria

A **Race Condition** occurs when multiple concurrent processes read and write shared data, and the final outcome depends entirely on the unpredictable order of thread execution.

The **Critical Section** is the block of code where shared resources (memory, file, variable) are accessed and updated.

#### The 3 Mandatory Criteria for Any Valid Critical Section Solution:
1. **Mutual Exclusion:** If process $P_i$ is executing in its critical section, no other processes can be executing in their critical sections simultaneously.
2. **Progress:** If no process is executing in its critical section and some processes wish to enter, only those processes that are not executing in their remainder section can participate in deciding who enters next, and this selection cannot be postponed indefinitely.
3. **Bounded Waiting:** There must exist a bound on the number of times that other processes are allowed to enter their critical sections after a process has made a request to enter and before that request is granted (prevents starvation).

---

### Software Synchronization Solutions

#### 1. Lock Variable (Fails Mutual Exclusion)
A single shared integer `lock = 0`. Before entering, process waits while `lock == 1`, then sets `lock = 1`.  
**Flaw:** If process $P_0$ reads `lock == 0`, and a context switch occurs *before* $P_0$ sets `lock = 1`, process $P_1$ can also see `lock == 0` and enter. Both processes enter critical section simultaneously!

#### 2. Strict Alternation / Turn Variable (Fails Progress)
A shared variable `turn = 0`. Process $P_0$ only enters if `turn == 0`, and sets `turn = 1` on exit.  
**Flaw:** Enforces rigid alternation. If process $P_0$ never wants to enter its critical section again, $P_1$ can never enter after its turn. Violates the **Progress** requirement.

#### 3. Peterson's Algorithm (Guaranteed Correct for 2 Processes)
Peterson's algorithm combines a `turn` variable with an array `flag[2]` expressing intent:

```c
// Shared Variables
boolean flag[2]; // Initially false
int turn;

// Process Pi (i = 0 or 1, j = 1 - i)
do {
    flag[i] = true;         // Declare intent to enter
    turn = j;               // Graciously give turn to competitor
    while (flag[j] && turn == j); // Busy wait condition

    /* CRITICAL SECTION */

    flag[i] = false;        // Exit Section: release intent

    /* REMAINDER SECTION */
} while (true);
```

#### Correctness Proof of Peterson's Algorithm:
1. **Mutual Exclusion:** For both to be in the critical section, `flag[0] == true` and `flag[1] == true`. But `turn` can only be `0` or `1`, never both simultaneously. The process that set `turn` last will be trapped in the while loop.
2. **Progress:** If $P_j$ does not want to enter, `flag[j] == false`, so $P_i$ enters immediately without waiting.
3. **Bounded Waiting:** $P_i$ will wait at most one turn because when $P_j$ exits, it sets `flag[j] = false`, freeing $P_i$.

> [!NOTE]
> On modern out-of-order execution multi-core processors, software algorithms like Peterson's can fail due to instruction reordering unless paired with explicit **Hardware Memory Barriers**.

---

### Hardware Synchronization

Modern multi-core processors provide atomic hardware instructions that execute in a single clock cycle without possibility of preemption:

#### 1. TestAndSet Lock (TSL):
```c
// Hardware atomic primitive
boolean TestAndSet(boolean *target) {
    boolean rv = *target;
    *target = true;
    return rv;
}

// Critical Section entry
while (TestAndSet(&lock)); // Spin until lock was false
/* CRITICAL SECTION */
lock = false;
```

#### 2. CompareAndSwap (CAS):
```c
// Hardware atomic primitive
int CompareAndSwap(int *value, int expected, int new_value) {
    int temp = *value;
    if (*value == expected)
        *value = new_value;
    return temp;
}
```
CAS forms the bedrock of modern non-blocking lock-free data structures and Java `AtomicInteger`.

---

### Synchronization Primitives: Mutex vs Semaphores

#### 1. Mutex (Mutual Exclusion Lock):
A locking mechanism used to synchronize access to a resource. It is **owned** by the thread that acquires it. Only the owner thread can release the mutex. Binary state (0 or 1).

#### 2. Semaphores:
An integer variable `S` accessed strictly through two standard atomic operations: **`wait()`** (historically named $P$ for *proberen* / test) and **`signal()`** (historically named $V$ for *verhogen* / increment).

```c
// Atomic wait() / P()
void wait(Semaphore S) {
    S.value--;
    if (S.value < 0) {
        // Add this process to S.waiting_queue
        block();
    }
}

// Atomic signal() / V()
void signal(Semaphore S) {
    S.value++;
    if (S.value <= 0) {
        // Remove a process P from S.waiting_queue
        wakeup(P);
    }
}
```

#### Types of Semaphores:
- **Binary Semaphore:** Value can only be `0` or `1`. Functions identically to a basic mutex lock, except semaphores have no thread ownership (any thread can signal).
- **Counting Semaphore:** Value spans an unrestricted integer domain ($-\infty$ to $+\infty$). Used to manage a finite pool of identical resource instances (initialized to count $N$).

#### Mutex vs Semaphore Comparison:
| Feature | Mutex | Semaphore |
| :--- | :--- | :--- |
| **Category** | Locking mechanism. | Signaling mechanism. |
| **Ownership** | Strict ownership: only the thread that locks can unlock. | No ownership: any thread/ISR can signal a semaphore. |
| **Capacity** | Single resource unit only. | Can manage multiple resource units ($N$). |
| **Operations** | `lock()` / `unlock()`. | `wait()` / `signal()` ($P$ and $V$). |

---

### Monitors & Condition Variables
A **Monitor** is a high-level programming language construct (encapsulated class/module) that enforces mutual exclusion automatically. Only one process can be active within a monitor at any given time.
- **Condition Variables:** Monitors use condition variables (e.g., `condition x;`) supporting two operations:
  - `x.wait()`: Suspends the invoking process and releases monitor mutual exclusion.
  - `x.signal()`: Resumes exactly one suspended process waiting on condition `x`.
- **Signaling Semantics:**
  - **Hoare Semantics (Signal-and-Wait):** The signaler yields control and the awakened process executes immediately.
  - **Mesa Semantics (Signal-and-Continue):** The signaler continues executing; the awakened process is moved to ready queue and must re-evaluate condition (`while` loop check). Used by Java and POSIX Pthreads.

---

### Priority Inversion & Priority Inheritance Protocol
**Priority Inversion** is a scheduling anomaly where a low-priority process ($L$) holds a resource needed by a high-priority process ($H$). A medium-priority process ($M$) preempts $L$ on the CPU, indirectly causing the high-priority process $H$ to wait indefinitely behind $M$!

```mermaid
sequenceDiagram
    participant H as High Priority (H)
    participant M as Medium Priority (M)
    participant L as Low Priority (L)
    participant R as Shared Resource (Lock)

    L->>R: Acquires Lock R
    Note over L: L executing in CS
    M->>L: Preempts L on CPU
    Note over M: M running (unrelated work)
    H->>R: Requests Lock R -> BLOCKED!
    Note over H: H blocked waiting on L, while M runs freely!
```

> [!WARNING]
> **Real-World Catastrophe (Mars Pathfinder 1997):** NASA's Mars Pathfinder spacecraft suffered recurring total system resets on Mars due to priority inversion between the high-priority attitude control thread and a low-priority meteorological data thread, preempted by medium-priority communications threads.
> **Solution: Priority Inheritance Protocol:** When process $H$ blocks waiting for a lock held by process $L$, process $L$ temporarily **inherits the high priority of $H$** until it releases the lock, preventing medium process $M$ from preempting it.

---

### Classic IPC Problems

#### 1. Producer-Consumer Problem (Bounded Buffer)
Producers produce items into a buffer of size $N$; consumers consume them. Producers must wait if buffer is full; consumers must wait if buffer is empty.

```c
// Shared Semaphores
semaphore mutex = 1; // Mutual exclusion for buffer access
semaphore empty = N; // Counts empty slots
semaphore full  = 0; // Counts filled slots

// Producer Process
do {
    // produce item
    wait(empty);
    wait(mutex);
    // insert item into buffer
    signal(mutex);
    signal(full);
} while (true);

// Consumer Process
do {
    wait(full);
    wait(mutex);
    // remove item from buffer
    signal(mutex);
    signal(empty);
    // consume item
} while (true);
```

#### 2. Readers-Writers Problem
Multiple concurrent readers can read shared data simultaneously. Only one writer can write at any time, requiring exclusive access.
- **First Readers-Writers Solution (Reader Preference):** Writers can starve if a continuous stream of readers arrives.
- **Controlled via:** `rw_mutex = 1`, `mutex = 1`, and integer `readcount = 0`. First reader acquires `rw_mutex`, subsequent readers bypass, and the last exiting reader releases `rw_mutex`.

#### 3. Dining Philosophers Problem
Five philosophers sit around a table with 5 chopsticks, spending life thinking and eating. A philosopher needs both left and right chopsticks to eat.
- **Deadlock Condition:** If all 5 philosophers become hungry simultaneously and pick up their left chopstick, all right chopsticks are unavailable. Everyone waits forever!
- **Standard Solutions:**
  1. Allow at most 4 philosophers at the table.
  2. Pick up both chopsticks only if both are available simultaneously (atomic check in monitor).
  3. Asymmetric solution: Odd philosophers pick up left chopstick first; even philosophers pick up right chopstick first.
""")

    # Module 4
    sections.append("""---

## Module 4: Deadlocks in Operating Systems

### System Model & Resource Allocation Graph (RAG)
A **Deadlock** is a situation where a set of concurrent processes are blocked because every process is holding a resource and waiting for another resource held by another process in the set.

#### Resource Allocation Graph (RAG):
A directed graph $G = (V, E)$ where vertices $V$ consist of Processes $P = \{P_1, P_2, \dots, P_n\}$ and Resource Types $R = \{R_1, R_2, \dots, R_m\}$.
- **Request Edge ($P_i \to R_j$):** Process $P_i$ has requested an instance of $R_j$ and is currently waiting.
- **Assignment Edge ($R_j \to P_i$):** An instance of resource $R_j$ has been allocated to process $P_i$.

```mermaid
graph LR
    P1((Process P1))
    P2((Process P2))
    R1[Resource R1]
    R2[Resource R2]
    
    P1 -- "Holds" --> R1
    R1 -- "Assigned" --> P1
    P1 -- "Requests" --> R2
    P2 -- "Holds" --> R2
    P2 -- "Requests" --> R1
```

> [!IMPORTANT]
> **Cycle & Deadlock Relationship:**
> - If the RAG contains **no cycles**, the system is definitely **NOT deadlocked**.
> - If the RAG contains a cycle and each resource type has **only 1 single instance**, then a **deadlock definitely exists**.
> - If resources have **multiple instances**, a cycle is a *necessary but not sufficient* condition (may or may not be deadlocked).

---

### The 4 Coffman Conditions
A deadlock can arise if and only if all four conditions hold **simultaneously**:

1. **Mutual Exclusion:** At least one resource must be held in a non-shareable mode (only one process at a time can use the resource).
2. **Hold and Wait:** A process must currently be holding at least one resource while waiting to acquire additional resources held by other processes.
3. **No Preemption:** Resources cannot be forcibly preempted from a process; they can only be released voluntarily after the process completes its task.
4. **Circular Wait:** A closed chain of processes $\{P_0, P_1, \dots, P_n\}$ exists such that $P_0$ is waiting for a resource held by $P_1$, $P_1$ waiting for $P_2$, $\dots$, and $P_n$ waiting for a resource held by $P_0$.

---

### Deadlock Handling Strategies

```
Deadlock Handling Strategies
 ├── 1. Deadlock Ignorance (Ostrich Algorithm) -> Used by Windows, Linux, macOS
 ├── 2. Deadlock Prevention -> Design system to eliminate at least 1 of 4 Coffman conditions
 ├── 3. Deadlock Avoidance -> Dynamically check states (Safe State & Banker's Algorithm)
 └── 4. Deadlock Detection & Recovery -> Allow deadlock to occur, detect via graph, recover
```

#### 1. Deadlock Ignorance (The Ostrich Algorithm)
The operating system simply pretends deadlocks never occur. If a deadlock happens, the system hangs and the user restarts the machine or kills the process.  
*Rationale:* Deadlocks occur infrequently in general computing, whereas the performance overhead of continuous avoidance or prevention algorithms drastically degrades daily system throughput.

---

### Deadlock Prevention
Deadlock prevention ensures that at least one of the 4 Coffman conditions can never hold:

| Condition to Eliminate | Prevention Mechanism | Trade-off / Performance Cost |
| :--- | :--- | :--- |
| **Mutual Exclusion** | Make all resources shareable (e.g., read-only files). | Inherently impossible for physical hardware (printers, tape drives, write buffers). |
| **Hold and Wait** | **Protocol 1:** Process must request and be allocated all required resources before execution begins.<br>**Protocol 2:** Process can request resources only when it holds zero resources (must release all current resources before requesting new ones). | Dismal resource utilization; starvation of processes requiring many popular resources. |
| **No Preemption** | If process $P_1$ holding resources requests resource $R$ that cannot be immediately allocated, all resources held by $P_1$ are preempted and returned to the pool. | Practical only for resources whose states can be easily saved and restored (CPU registers, RAM). Disastrous for disks/printers. |
| **Circular Wait** | Enforce a strict **global linear ordering** of all resource types: $F: R \to \mathbb{N}$. Processes can only request resources in strictly increasing numerical order: $F(R_i) < F(R_j)$. | Most practical prevention method, but artificially constrains dynamic programming flexibility. |

---

### Deadlock Avoidance & Banker's Algorithm

Deadlock avoidance requires the OS to receive *a priori* information regarding the maximum resources each process will ever claim during its execution.

#### Safe State vs Unsafe State:
- **Safe State:** A state is safe if there exists a **Safe Sequence** $\langle P_1, P_2, \dots, P_n \rangle$ such that for each $P_i$, the resources that $P_i$ can still request can be satisfied by the currently available resources plus resources held by all preceding processes $P_j$ ($j < i$).
- **Unsafe State:** Not necessarily a deadlock, but carries the potential to transition into deadlock if processes request their maximum claims.
- **Deadlock is a strict subset of Unsafe States.**

```mermaid
graph TD
    subgraph AllStates["All Possible System States"]
        Safe["Safe States (Deadlock Free Guaranteed)"]
        subgraph Unsafe["Unsafe States"]
            Deadlock["Deadlock States"]
        end
    end
```

#### Banker's Algorithm for Multiple Resource Instances:
Let $n$ be number of processes, and $m$ be resource types.
- `Available[m]`: Available instances of each resource type.
- `Max[n][m]`: Maximum demand of each process.
- `Allocation[n][m]`: Currently allocated instances to each process.
- `Need[n][m]`: Remaining resource need of each process:
  $$\mathbf{Need[i][j] = Max[i][j] - Allocation[i][j]}$$

#### Complete Numerical Example:
Given 5 processes ($P_0$ to $P_4$) and 3 resources ($A=10, B=5, C=7$):

| Process | Allocation ($A, B, C$) | Max Demand ($A, B, C$) | Need Matrix ($Max - Alloc$) |
| :---: | :---: | :---: | :---: |
| **$P_0$** | 0 1 0 | 7 5 3 | 7 4 3 |
| **$P_1$** | 2 0 0 | 3 2 2 | 1 2 2 |
| **$P_2$** | 3 0 2 | 9 0 2 | 6 0 0 |
| **$P_3$** | 2 1 1 | 2 2 2 | 0 1 1 |
| **$P_4$** | 0 0 2 | 4 3 3 | 4 3 1 |

Total Allocated: $A=7, B=2, C=5$.  
Initial Available Vector: $\text{Total} - \text{Allocated} = (10-7, 5-2, 7-5) = \mathbf{(3, 3, 2)}$.

**Safety Algorithm Execution Step-by-Step:**
1. Check $P_0$: Need $(7, 4, 3) \le \text{Available } (3, 3, 2)$? **No.**
2. Check $P_1$: Need $(1, 2, 2) \le (3, 3, 2)$? **Yes!**  
   Execute $P_1$, release its allocation: $\text{Available} = (3, 3, 2) + (2, 0, 0) = \mathbf{(5, 3, 2)}$.
3. Check $P_3$: Need $(0, 1, 1) \le (5, 3, 2)$? **Yes!**  
   Execute $P_3$, release: $\text{Available} = (5, 3, 2) + (2, 1, 1) = \mathbf{(7, 4, 3)}$.
4. Check $P_4$: Need $(4, 3, 1) \le (7, 4, 3)$? **Yes!**  
   Execute $P_4$, release: $\text{Available} = (7, 4, 3) + (0, 0, 2) = \mathbf{(7, 4, 5)}$.
5. Check $P_0$: Need $(7, 4, 3) \le (7, 4, 5)$? **Yes!**  
   Execute $P_0$, release: $\text{Available} = (7, 4, 5) + (0, 1, 0) = \mathbf{(7, 5, 5)}$.
6. Check $P_2$: Need $(6, 0, 0) \le (7, 5, 5)$? **Yes!**  
   Execute $P_2$, release: $\text{Available} = (7, 5, 5) + (3, 0, 2) = \mathbf{(10, 5, 7)}$.

**Result:** System is in a **Safe State**.  
Safe Sequence: $\mathbf{\langle P_1, P_3, P_4, P_0, P_2 \rangle}$.

---

### Deadlock Detection & Recovery

If deadlocks are neither prevented nor avoided, the system must periodically run detection algorithms:
- **Single Resource Instances:** Construct a **Wait-For Graph (WFG)** by compressing the RAG (removing resource nodes). Deadlock exists if and only if a directed cycle exists in the WFG ($O(V^2)$ via Tarjan's or DFS).
- **Multiple Instances:** Variant of Banker's Algorithm verifying if available resources can satisfy remaining requests.

#### Recovery Techniques:
1. **Process Termination:**
   - Abort all deadlocked processes (brutal, wastes work).
   - Abort one process at a time until the deadlock cycle is broken (select victim based on priority, computation time spent, resources held).
2. **Resource Preemption:**
   - **Victim Selection:** Determine which resource to take from which process to minimize cost.
   - **Rollback:** Roll back the victim process to a safe checkpoint state.
   - **Starvation Guard:** Ensure the same process is not repeatedly chosen as victim (track retry count).

---

### Deadlock vs Starvation vs Livelock

| Metric | Deadlock | Starvation (Indefinite Blocking) | Livelock |
| :--- | :--- | :--- | :--- |
| **Definition** | Set of processes permanently blocked waiting for resources held by each other. | Process is ready to run, but perpetually bypassed by scheduler or allocator. | Processes actively change internal states in response to each other, but make zero progress. |
| **Process State** | **Blocked / Waiting** (Consumes 0% CPU). | **Ready** (waiting in ready queue). | **Running / Active** (Consumes 100% CPU). |
| **Cause** | Circular dependency of resources under Coffman conditions. | Unfair scheduling or priority biases (e.g., SJF favoring short jobs). | Symmetrical reaction logic in recovery or collision handling (e.g., Ethernet collision backoff failure). |
| **Detection** | Cycle in Wait-For Graph. | Hard to detect; identified by abnormally high latency metrics. | Monitored by watchdog timers and progress counters. |
""")

    # Module 5
    sections.append("""---

## Module 5: Multithreading & Concurrency Models

### Thread Concept
A **Thread** is the basic unit of CPU utilization. It comprises a **Thread ID**, a **Program Counter (PC)**, a **Register Set**, and a **Stack Space**. It shares with other peer threads belonging to the same process its **Code Segment**, **Data Segment**, and **Operating System Resources** (such as open file descriptors and signals).

```
  Traditional Heavyweight Process                Multithreaded Process
  ┌─────────────────────────────────┐           ┌─────────────────────────────────┐
  │ Code │ Data │ Heap │ Open Files │           │ Code │ Data │ Heap │ Open Files │
  ├─────────────────────────────────┤           ├─────────┬─────────┬─────────────┤
  │ Registers     │ Program Counter │           │ Regs/PC │ Regs/PC │ Regs/PC     │
  ├───────────────┴─────────────────┤           ├─────────┼─────────┼─────────────┤
  │ Stack (Single Execution Thread) │           │ Stack 1 │ Stack 2 │ Stack 3     │
  └─────────────────────────────────┘           └─────────┴─────────┴─────────────┘
```

#### Primary Benefits of Multithreading:
1. **Responsiveness:** An interactive application can remain responsive to user input while a background worker thread executes lengthy disk/network operations.
2. **Resource Sharing:** Threads naturally share the memory address space and open file descriptors of their parent process without expensive IPC.
3. **Economy:** Allocating memory and managing context switches for threads is vastly cheaper than full processes (e.g., in Solaris, creating a process is 30 times slower than creating a thread).
4. **Multiprocessor Utilization:** Concurrently executing threads can run in true parallel hardware fashion on separate physical CPU cores.

---

### User-Level Threads (ULT) vs Kernel-Level Threads (KLT)

```mermaid
graph TD
    subgraph ULT_Arch["User-Level Threads (Many-to-One)"]
        UT1["User Thread 1"]
        UT2["User Thread 2"]
        UT3["User Thread 3"]
        ULib["User-Space Thread Library"]
        K1["Single Kernel Thread"]
        UT1 & UT2 & UT3 --> ULib --> K1
    end
    subgraph KLT_Arch["Kernel-Level Threads (One-to-One)"]
        KT1["User Thread 1"] <--> CK1["Kernel Thread 1"]
        KT2["User Thread 2"] <--> CK2["Kernel Thread 2"]
    end
```

| Dimension | User-Level Threads (ULT) | Kernel-Level Threads (KLT) |
| :--- | :--- | :--- |
| **Management** | Managed entirely by user-space runtime thread library (POSIX Pthreads, Green Threads). | Managed natively by the operating system kernel scheduler. |
| **Kernel Awareness** | Kernel is completely unaware of thread existence; sees only one monolithic process. | Kernel is fully aware of each thread individually and schedules them per core. |
| **Context Switch Speed** | Blazingly fast; requires zero mode switches to kernel mode. | Slower; requires kernel mode switch and register saving. |
| **Blocking Problem** | **Catastrophic:** If one user thread makes a blocking system call (e.g., read disk), the kernel blocks the entire process! | **Non-blocking:** If one thread blocks, the kernel schedules other threads of the process. |
| **Multi-Core Scaling** | Cannot utilize multiple physical CPU cores concurrently. | Scales natively across all CPU cores in parallel. |

---

### Multithreading Models

1. **Many-to-One Model:**
   - Maps many user-level threads to a single kernel thread.
   - Extremely fast thread management in user space.
   - *Downside:* Inability to utilize multi-core parallelism; a single blocking system call halts all threads.
2. **One-to-One Model:**
   - Maps each user thread directly to a dedicated kernel thread.
   - Provides true hardware parallelism and prevents blocking issues.
   - Used by modern **Linux, Windows, and macOS**.
   - *Downside:* Creating too many threads strains kernel memory.
3. **Many-to-Many Model:**
   - Multiplexes many user-level threads onto a smaller or equal number of kernel threads.
   - Developers can create thousands of lightweight user threads without overwhelming the kernel.
4. **Two-Level Model:**
   - Variant of Many-to-Many that also permits specific critical user threads to be bound directly to a dedicated kernel thread.

---

### Concurrency vs Parallelism & Amdahl's Law

- **Concurrency:** The ability of a system to handle multiple tasks by interleaving their execution over time (can occur on a single CPU core via rapid context switching).
- **Parallelism:** The ability of a system to execute multiple tasks **at the exact same physical instant** (requires multiple physical CPU cores).

#### Amdahl's Law:
Defines the maximum theoretical speedup $S$ achievable by adding more processor cores $N$ to an application with a serial (non-parallelizable) fraction $S_{\text{serial}} = (1 - P)$, where $P$ is the parallel fraction:

$$\mathbf{S_{\text{latency}} = \frac{1}{(1 - P) + \frac{P}{N}}}$$

> [!TIP]
> **Amdahl's Law Implications:** If 25% of an application code must execute serially ($P = 0.75$), even with an infinite number of CPU cores ($N \to \infty$), the maximum speedup can never exceed:
> $$\frac{1}{0.25 + 0} = 4\times$$
> Hardware scaling hits severe diminishing returns without eliminating serial bottlenecks!
""")

    # Module 6
    sections.append("""---

## Module 6: Memory Management & Virtual Memory

### Memory Hierarchy & Address Spaces

```
           Speed / Cost per bit              Capacity
             ▲ Registers (0.5 ns)               │ 1 KB
             │ L1/L2/L3 Cache (1-10 ns)         │ 1-64 MB
             │ Main Memory / RAM (50-100 ns)    │ 8-64 GB
             │ SSD / NVMe (10-100 μs)           │ 512 GB - 4 TB
             ▼ HDD / Secondary (5-10 ms)        ▼ 10 TB+
```

#### Logical vs Physical Address Space:
- **Logical (Virtual) Address:** An address generated by the CPU during program execution. The set of all logical addresses generated by a program is its Logical Address Space.
- **Physical Address:** The actual hardware memory location in physical RAM chips (DRAM). The set of all physical addresses corresponding to logical addresses is the Physical Address Space.
- **Memory Management Unit (MMU):** The hardware device mapping virtual addresses to physical addresses at runtime using a base register (relocation register):
  $$\text{Physical Address} = \text{Logical Address} + \text{Relocation Register}$$

---

### Contiguous Memory Allocation

#### Fixed Partitioning (MFT - Multiprogramming with Fixed Tasks):
- RAM is divided into fixed-size partitions at boot time.
- Each partition holds exactly one process.
- **Internal Fragmentation:** Memory inside an allocated partition that is unused by the process. (E.g., 25 KB process placed into a 32 KB partition wastes 7 KB).
- **Degree of Multiprogramming is fixed** by number of partitions.

#### Dynamic Partitioning (MVT - Multiprogramming with Variable Tasks):
- Partitions are created dynamically to match the exact size required by arriving processes.
- Eliminates internal fragmentation.
- **External Fragmentation:** Total free memory space across the system is sufficient to satisfy a request, but the space is fragmented into scattered non-contiguous holes.
- **Solution: Compaction:** Shuffling memory contents to place all free holes together into one large block. Heavy CPU overhead!

---

### Partition Allocation Strategies

When allocating a hole of size $S$ from free memory:

| Allocation Policy | Search Mechanism | Computational Overhead | Fragmentation Behavior |
| :--- | :--- | :--- | :--- |
| **First Fit** | Allocates the *first* hole in the free list that is large enough ($H \ge S$). | Fastest; stops searching immediately upon finding candidate. | Creates fragmentation at the beginning of memory address space. |
| **Best Fit** | Searches the *entire* list to find the smallest hole that is large enough ($H - S$ is minimized). | Slow; must traverse entire list (unless ordered by size). | Produces the smallest leftover tiny holes, creating severe external fragmentation. |
| **Worst Fit** | Allocates the *largest* available hole ($H - S$ is maximized). | Slow; must search entire list. | Produces the largest remaining leftover hole, which may remain usable for another task. |
| **Next Fit** | Variant of First Fit; begins search from the location of the previous allocation. | Fast. | Disperses fragments evenly across memory. |

---

### Non-Contiguous Allocation: Paging

**Paging** is a memory management scheme that permits the physical address space of a process to be non-contiguous, completely eliminating external fragmentation.

```mermaid
graph LR
    subgraph LogicalAddress["CPU Logical Address"]
        P["Page Number (p)"]
        D["Page Offset (d)"]
    end
    subgraph PageTable["Page Table"]
        PT_Map["Index p ➔ Frame f"]
    end
    subgraph PhysicalMemory["Physical RAM"]
        F["Frame Number (f)"]
        PD["Offset (d)"]
    end
    
    P --> PageTable --> F
    D --> PD
```

- **Frames:** Physical memory is broken into fixed-size blocks called Frames.
- **Pages:** Logical address space is broken into blocks of identical size called Pages.
- **Address Breakdown:** Given logical address space $2^m$ and page size $2^n$:
  - Higher $(m - n)$ bits = **Page Number ($p$)**
  - Lower $n$ bits = **Page Offset ($d$)**
- **Address Translation Formula:**
  $$\mathbf{\text{Physical Address} = (f \times \text{Page Size}) + d}$$
- **Fragmentation in Paging:** Completely eliminates external fragmentation! However, **Internal Fragmentation** can occur on the very last page of a process (average loss = $\frac{1}{2} \times \text{Page Size}$).

---

### Translation Lookaside Buffer (TLB) & EMAT

Because page tables reside in main memory, translating an address requires **two memory accesses**: one to fetch the frame number from the page table, and a second to access the actual data.  
To accelerate translation, the MMU uses a high-speed hardware associative cache called the **Translation Lookaside Buffer (TLB)**.

```mermaid
graph TD
    CPU["CPU generates Virtual Address (p, d)"]
    TLB_Check{"p in TLB? (TLB Hit?)"}
    TLB_Hit["Get Frame f directly from TLB (0.5 ns)"]
    TLB_Miss["Access Page Table in RAM (100 ns)"]
    UpdateTLB["Load (p, f) into TLB"]
    AccessRAM["Access Physical RAM at (f, d)"]
    
    CPU --> TLB_Check
    TLB_Check -- Yes (Hit) --> TLB_Hit --> AccessRAM
    TLB_Check -- No (Miss) --> TLB_Miss --> UpdateTLB --> AccessRAM
```

#### Effective Memory Access Time (EMAT) Formula:
Let $h$ be the TLB Hit Ratio ($0 \le h \le 1$), $t_{\text{tlb}}$ be TLB lookup time, and $t_m$ be main memory access time:

$$\mathbf{\text{EMAT} = h \cdot (t_{\text{tlb}} + t_m) + (1 - h) \cdot (t_{\text{tlb}} + 2 \cdot t_m)}$$

#### Mathematical Example:
If TLB lookup takes $20\,\text{ns}$, RAM access takes $100\,\text{ns}$, and Hit Ratio $h = 90\%$:
$$\text{EMAT} = 0.90 \times (20 + 100) + 0.10 \times (20 + 200) = 0.90 \times 120 + 0.10 \times 220 = 108 + 22 = \mathbf{130\,\text{ns}}$$
Without TLB, every memory access takes $200\,\text{ns}$ (a $35\%$ performance gain!).

---

### Multilevel Paging & Inverted Page Tables

On a 32-bit system with 4 KB pages, a page table has $2^{20}$ entries (1 million entries $\times$ 4 bytes = 4 MB per process!). On a 64-bit architecture, a single flat page table would require millions of Gigabytes of RAM.

#### Multilevel Paging:
The page table itself is paged into hierarchical levels. In two-level paging on a 32-bit machine:
- $p_1$ (10 bits): Index into the outer page table.
- $p_2$ (10 bits): Index into the inner page table.
- $d$ (12 bits): Page offset ($2^{12} = 4096 = 4\,\text{KB}$).

#### Inverted Page Table:
Instead of tracking pages per process, the **Inverted Page Table** has only one entry for each physical frame in RAM.
- Entry structure: $\langle \text{PID}, \text{Page Number} \rangle$.
- Dramatically reduces memory required to store page tables.
- Downside: Searching requires hashing; translation on TLB miss is slower.

---

### Segmentation

**Segmentation** is a memory management scheme that supports the user's view of memory. Rather than arbitrary fixed pages, memory is divided into variable-length logical units:
- Main Program, Stack, Symbol Table, Heap, Standard Library Functions.

#### Address Translation:
A logical address is a two-tuple: $\mathbf{\langle \text{Segment Number } s, \text{Offset } d \rangle}$.
- **Segment Table:** Stores **Base** (starting physical address) and **Limit** (length of segment).
- **Validation Check:**
  $$\text{If } d \ge \text{Limit} \implies \text{Trap: Segmentation Fault (Invalid Memory Access)}$$
  $$\text{Physical Address} = \text{Base} + d$$

#### Segmentation vs Paging Comparison:
| Dimension | Paging | Segmentation |
| :--- | :--- | :--- |
| **Block Size** | Fixed size (typically 4 KB). | Variable dynamic size. |
| **Programmer View** | Invisible to user/programmer; handled by OS/hardware. | Matches logical modular view of programmer. |
| **Fragmentation** | Suffers from internal fragmentation (zero external). | Suffers from external fragmentation (zero internal). |
| **Address Structure** | Flat linear address split into $(p, d)$. | Two-dimensional address tuple $(s, d)$. |

---

### Virtual Memory, Demand Paging & Page Faults

**Virtual Memory** decouples logical memory from physical memory, allowing the execution of processes that require vastly more address space than physically available in RAM.

#### Demand Paging:
Pages are loaded into physical RAM only when demanded during program execution (Lazy Swapper / Pager).
- **Valid-Invalid Bit:** Each page table entry contains a flag:
  - `Valid (1)`: Page is in legal memory AND currently resident in physical RAM.
  - `Invalid (0)`: Page is either illegal (out of bounds) OR valid but currently stored on disk backing store.

#### Page Fault Handling Sequence:
When the CPU references a page whose bit is marked `Invalid`:
1. Hardware detects invalid bit and fires an internal interrupt: **Page Fault Trap** to the OS.
2. OS kernel traps into supervisor mode and saves user process registers.
3. OS checks internal PCB tables to verify if memory reference was legal or illegal. (If illegal $\to$ terminate with Segmentation Fault).
4. OS finds a free physical frame in RAM (or selects a victim frame via page replacement if RAM is full).
5. OS schedules disk I/O to read the requested page from swap backing store into the allocated frame.
6. When disk read finishes, I/O interrupt fires; OS updates the Page Table entry with frame number $f$ and flips bit to `Valid (1)`.
7. OS restores process registers and restarts the exact instruction that faulted.

---

### Page Replacement Algorithms

When a page fault occurs and zero free frames exist in RAM, the OS must choose a victim page to swap out to disk.

#### 1. First-In, First-Out (FIFO)
- Replaces the oldest page brought into memory.
- **Belady's Anomaly:** For certain page replacement algorithms (primarily FIFO), the page fault rate may *increase* as the number of allocated physical frames *increases*!
- *Example Reference String:* `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`. With 3 frames: 9 page faults. With 4 frames: 10 page faults!

#### 2. Optimal Page Replacement (OPT / MIN / Clairvoyant)
- Replaces the page that will **not be used for the longest period of time in the future**.
- **Provably optimal** algorithm yielding the absolute minimum page faults.
- Theoretical benchmark; cannot be implemented in general OS because future reference strings cannot be predicted.

#### 3. Least Recently Used (LRU)
- Replaces the page that has **not been used for the longest period of time in the past** (approximates OPT using past history).
- Never suffers from Belady's Anomaly (belongs to the class of **Stack Algorithms**).
- Requires hardware support (Counters or Doubly-Linked Stacks).

#### 4. Second-Chance (Clock) Algorithm
- Efficient hardware approximation of LRU.
- Arranges pages in a circular buffer with a clock hand pointer. Each page has a hardware **Reference Bit** ($R$):
  - If page referenced by CPU $\to R = 1$.
  - When selecting victim: if $R == 0$, select page for replacement.
  - If $R == 1$, clear $R = 0$, advance clock hand, and inspect next page (giving it a "second chance").

---

### Thrashing & Working Set Model

**Thrashing** is a pathological state where the CPU spends more time swapping pages into and out of disk backing store than executing user instructions!

```
  CPU Utilization %
    100 ┌───────────▲
        │          / \
        │         /   \
        │        /     \ ◄─── Catastrophic Thrashing Crash
        │       /       \
      0 └──────┴─────────┴─────────────►
        Degree of Multiprogramming
```

- **Root Cause:** When the sum of active locality requirements across all executing processes exceeds total available physical RAM frames:
  $$\sum \text{Working Set Size}_i > \text{Total Physical Frames}$$
- **Working Set Model:**
  - Uses parameter $\Delta$ defining the working set window (number of most recent page references).
  - The **Working Set ($WS_i$)** is the set of pages referenced in the most recent $\Delta$ time units.
  - If $\sum |WS_i| > \text{Total Frames}$, the OS medium-term scheduler swaps out an entire process to free frames, restoring CPU productivity.
- **Page Fault Frequency (PFF):** Measures page fault rate per process. If rate exceeds upper threshold, allocate more frames. If rate drops below lower threshold, reclaim frames.
""")

    # Module 7
    sections.append("""---

## Module 7: Storage Systems & File Management

### File Concept & Access Methods
A **File** is a named collection of related information recorded on secondary storage.

#### File Attributes:
Name, Identifier (unique inode number), Type, Location (pointer to device/blocks), Size, Protection (read/write/execute permissions), Time/Date/User Identification.

#### File Access Methods:
1. **Sequential Access:** Information is processed in order, one record after another (e.g., compilers, audio streams). Read next, Write next.
2. **Direct / Relative Access:** Program can read or write records rapidly in arbitrary order using block number as relative offset (e.g., database index systems).
3. **Indexed Access:** An index is constructed containing pointers to blocks. Searching the index locates the record pointer directly.

---

### Directory Structures

```mermaid
graph TD
    subgraph TreeDir["Hierarchical Tree Directory Structure"]
        Root["/ (Root)"]
        Home["/home"]
        Etc["/etc"]
        User["/home/vinne"]
        Doc["doc.txt"]
        
        Root --> Home & Etc
        Home --> User --> Doc
    end
```

| Structure | Organization | Advantages | Disadvantages |
| :--- | :--- | :--- | :--- |
| **Single-Level Directory** | All files reside in a single flat directory. | Simple. | Severe naming collisions; impossible for multi-user systems. |
| **Two-Level Directory** | Master directory points to individual User File Directories (UFD). | Eliminates name collisions between different users. | Users cannot cooperate or share files easily; no grouping of subdirectories. |
| **Tree-Structured Directory** | Arbitrary tree hierarchy with subdirectories. (Used by Windows, Linux). | Clean recursive organization; relative and absolute pathing. | File sharing across branches requires duplication unless links are used. |
| **Acyclic-Graph Directory** | Permits directories to share subdirectories and files via links. | Natural collaboration without data duplication. | Danger of dangling pointers upon file deletion; requires reference counting. |

---

### File Allocation Methods

How files are allocated physical disk blocks:

#### 1. Contiguous Allocation:
- Each file occupies a contiguous set of consecutive blocks on the physical disk.
- *Pros:* Superb sequential and direct access read performance (minimal disk head movement).
- *Cons:* Severe **external fragmentation**; files cannot easily grow without reallocation.

#### 2. Linked Allocation:
- Each file is a linked list of disk blocks scattered anywhere on disk. Each block contains a pointer to the next block.
- *Pros:* Zero external fragmentation; files can grow indefinitely.
- *Cons:* Terrible direct access performance ($O(N)$ traversal); pointer space overhead (4 bytes lost per block); reliability risk (broken pointer loses rest of file).
- **File Allocation Table (FAT):** Caches all block pointers into a single table at the beginning of the volume (used by MS-DOS, FAT32).

#### 3. Indexed Allocation & UNIX Inode:
- Brings all pointers together into a dedicated **Index Block**.
- Supports direct access without external fragmentation.
- **The UNIX Inode Architecture:**

```
  UNIX Inode Structure
  ┌────────────────────────────────────────────────────────┐
  │ File Metadata (Mode, UID, GID, Size, Timestamps)       │
  ├────────────────────────────────────────────────────────┤
  │ Direct Pointers (Blocks 0 - 11)   ➔ Direct Data Blocks │
  ├────────────────────────────────────────────────────────┤
  │ Single Indirect Pointer           ➔ Block of Pointers  │
  ├────────────────────────────────────────────────────────┤
  │ Double Indirect Pointer           ➔ Pointers ➔ Pointers│
  ├────────────────────────────────────────────────────────┤
  │ Triple Indirect Pointer           ➔ Ptr ➔ Ptr ➔ Ptr   │
  └────────────────────────────────────────────────────────┘
```

#### Maximum File Size Calculation in UNIX Inode:
Assume block size $B = 4\,\text{KB}$ and disk pointer size $P = 4\,\text{Bytes}$.  
Number of pointers per index block $= \frac{B}{P} = \frac{4096}{4} = 1024 = 2^{10}$.
- 12 Direct Blocks: $12 \times 4\,\text{KB} = 48\,\text{KB}$
- 1 Single Indirect: $1024 \times 4\,\text{KB} = 4\,\text{MB}$
- 1 Double Indirect: $1024^2 \times 4\,\text{KB} = 1024 \times 1024 \times 4\,\text{KB} = 4\,\text{GB}$
- 1 Triple Indirect: $1024^3 \times 4\,\text{KB} = 1024 \times 1024 \times 1024 \times 4\,\text{KB} = 4\,\text{TB}$  
$$\mathbf{\text{Max File Size} = 48\,\text{KB} + 4\,\text{MB} + 4\,\text{GB} + 4\,\text{TB} \approx 4.004\,\text{TB}}$$

---

### Free Space Management

1. **Bit Vector / Bitmap:** Free blocks represented by 1 bit (`0` = allocated, `1` = free). Fast calculation of first free block via CPU bitwise hardware instructions (`find first bit`).
2. **Linked Free List:** Keeps a linked list of all free disk blocks. Low space overhead, but slow list traversal.
3. **Grouping:** First free block stores addresses of next $n$ free blocks.
4. **Counting:** Stores starting block address and count of contiguous free blocks, optimizing for contiguous disk writes.

---

### Magnetic Disk Architecture & Latency Components

A traditional Hard Disk Drive (HDD) contains rotating platters coated with magnetic material:
- **Platters & Surfaces:** Disk has multiple platters; each platter has two surfaces.
- **Tracks & Sectors:** Each surface is divided into concentric rings called **Tracks**, and tracks are subdivided into **Sectors** (historically 512 bytes, modern 4 KB).
- **Cylinders:** The set of tracks at one arm position across all platter surfaces forms a **Cylinder**.

#### Components of Total Disk Access Time:
$$\mathbf{\text{Access Time} = \text{Seek Time} + \text{Rotational Latency} + \text{Transfer Time} + \text{Controller Overhead}}$$

1. **Seek Time:** Time for read/write head assembly to move mechanically to the target cylinder (dominant mechanical latency: 3 to 10 ms).
2. **Rotational Latency:** Time waiting for target sector to rotate underneath the head:
   $$\text{Average Rotational Latency} = \frac{1}{2} \times \frac{60}{\text{RPM}}$$
   *(For a 7200 RPM drive: $\frac{60}{7200 \times 2} = 4.167\,\text{ms}$).*
3. **Transfer Time:** Time to magnetically read/write data bits off the platter surface:
   $$\text{Transfer Time} = \frac{\text{Data Size}}{\text{Transfer Rate}}$$

---

### Disk Scheduling Algorithms

The primary goal of disk scheduling is to minimize total head mechanical movement (**Total Seek Count**):

- **FCFS (First-Come, First-Served):** Requests serviced strictly in arrival order. Fair, but incurs wild mechanical arm thrashing across cylinders.
- **SSTF (Shortest Seek Time First):** Services the request closest to the current head position. Minimizes seek time, but causes **Starvation** for distant cylinders.
- **SCAN (Elevator Algorithm):** Head moves in one direction servicing requests until it hits the end of the disk, then reverses direction servicing requests on the way back.
- **C-SCAN (Circular SCAN):** Head moves in one direction servicing requests. When reaching the end, it immediately returns to the beginning of the disk without servicing requests on the return trip, providing uniform wait times.
- **LOOK & C-LOOK:** Practical optimizations of SCAN/C-SCAN. Head travels only as far as the *final request* in each direction before reversing, instead of traveling to the physical disk edge!

---

### I/O Systems & Techniques

- **Programmed I/O (Polling):** CPU continuously loops reading a device status register until the device is ready. Wastes massive CPU cycles.
- **Interrupt-Driven I/O:** Device controller fires a hardware interrupt line when ready. CPU executes other tasks until notified.
- **Direct Memory Access (DMA):** Device controller transfers an entire block of data directly to/from main memory without routing bytes through the CPU. CPU is interrupted only once per entire block transfer.
- **Spooling (Simultaneous Peripheral Operations On-Line):** Buffers data for slow devices (like printers) onto disk so high-speed applications do not block.
- **Buffering:** Preserves data in memory during transfer between two devices operating at mismatched speeds or block sizes.

---

### RAID Architectures (Redundant Array of Independent Disks)

```
 RAID Level Comparison
 ├── RAID 0: Block Striping (Pure Performance, Zero Redundancy, Tolerates 0 failures)
 ├── RAID 1: Mirroring (Full Redundancy, 100% capacity overhead, Tolerates 1 failure per pair)
 ├── RAID 5: Block Striping with Distributed Parity (Capacity: N-1 disks, Tolerates 1 failure)
 ├── RAID 6: Dual Distributed Parity (Capacity: N-2 disks, Tolerates 2 simultaneous failures)
 └── RAID 10: Striped Mirrors (RAID 1+0, Extreme Performance & Fault Tolerance)
```

| RAID Level | Minimum Disks | Usable Storage Capacity | Fault Tolerance | Primary Use Case |
| :--- | :---: | :---: | :---: | :--- |
| **RAID 0** | 2 | $N \times \text{Disk Size}$ | **0 Disks** (Any failure destroys data). | Video editing, high-performance caches. |
| **RAID 1** | 2 | $\frac{N}{2} \times \text{Disk Size}$ | 1 disk per mirrored pair. | OS boot drives, financial transaction logs. |
| **RAID 5** | 3 | $(N - 1) \times \text{Disk Size}$ | **1 Disk** failure. | General file servers, balanced enterprise storage. |
| **RAID 6** | 4 | $(N - 2) \times \text{Disk Size}$ | **2 Disks** simultaneous failure. | High-density enterprise storage arrays. |
| **RAID 10** | 4 | $\frac{N}{2} \times \text{Disk Size}$ | 1 disk per mirror sub-array. | High-load relational databases (RDBMS). |
""")

    # Module 8
    sections.append("""---

## Module 8: System Protection, Security & Virtualization

### Protection Domains & Access Matrix
**Protection** refers to mechanisms for controlling the access of programs, processes, or users to system resources.

#### Access Matrix Model:
Rows represent **Domains** (Users / Processes); Columns represent **Objects** (Files, Devices, Memory):

| Domain / User | File A | File B | Printer 1 |
| :--- | :--- | :--- | :--- |
| **Domain 1** | Read | Read, Write | Execute |
| **Domain 2** | Read | — | Execute |
| **Domain 3** | Read, Write, Delete | Read | — |

#### Implementations:
1. **Access Control Lists (ACLs):** Column-wise decomposition. Each object maintains a list of domains and their granted access rights (e.g., UNIX file permissions `rwxr-xr--`).
2. **Capability Lists:** Row-wise decomposition. Each domain maintains a list of objects and rights it is authorized to access (unforgeable ticket/token).

---

### Protection Rings
CPUs enforce architectural security boundaries using hierarchical privilege rings (e.g., x86 rings 0 through 3):
- **Ring 0 (Kernel Mode):** Core OS kernel, device drivers, MMU control.
- **Ring 1 & 2:** Device drivers (rarely used in consumer OS).
- **Ring 3 (User Mode):** Application programs, graphical user interfaces, shells.

---

### Hypervisors & Modern Virtualization

```mermaid
graph TD
    subgraph Type1["Type-1 Bare-Metal Hypervisor"]
        HW1["Hardware"]
        H1["Hypervisor (VMware ESXi, Xen, KVM)"]
        VM1["VM 1: Guest OS + Apps"]
        VM2["VM 2: Guest OS + Apps"]
        HW1 --> H1 --> VM1 & VM2
    end
    subgraph Type2["Type-2 Hosted Hypervisor"]
        HW2["Hardware"]
        HostOS["Host OS (Windows, macOS)"]
        H2["Hypervisor App (VirtualBox, VMware Workstation)"]
        VM3["VM: Guest OS + Apps"]
        HW2 --> HostOS --> H2 --> VM3
    end
```

#### Containers vs Virtual Machines:
- **Virtual Machines (Hardware Virtualization):** Hypervisor emulates virtual hardware. Each VM runs a complete guest operating system kernel. High isolation, but heavy disk/RAM overhead and slow boot time.
- **Containers (OS-Level Virtualization):** Containers share the host OS kernel using kernel primitives (**Linux cgroups** for resource limits and **namespaces** for process/network isolation; e.g., Docker). Extremely lightweight, near-zero startup overhead, high density.
""")

    # Module 9
    sections.append("""---

## Module 9: Formulas Master Cheat Sheet & Top 25 Interview Questions

### Formulas Summary

```
========================================================================================
                          OS FORMULAS MASTER REFERENCE
========================================================================================

1. CPU SCHEDULING METRICS:
   - Turnaround Time (TAT)       = Completion Time (CT) - Arrival Time (AT)
   - Waiting Time (WT)          = Turnaround Time (TAT) - Burst Time (BT)
   - Response Time (RT)         = Time of First CPU Allocation - Arrival Time (AT)
   - CPU Utilization (%)        = (Total Busy CPU Time / Total Elapsed Time) * 100
   - Exponential Smoothing BT   = τ_{n+1} = α * t_n + (1 - α) * τ_n

2. MEMORY MANAGEMENT & PAGING:
   - Page Offset bits (d)       = log2(Page Size in Bytes)
   - Number of Pages            = Logical Address Space / Page Size
   - Physical Address           = (Frame Number * Page Size) + Offset
   - Effective Memory Access (EMAT) = h * (t_tlb + t_m) + (1 - h) * (t_tlb + 2 * t_m)
   - Demand Paging EAT          = (1 - p) * t_m + p * (Page Fault Service Time)
   - Working Set Equation       = WSS_i = |{pages referenced in last Δ time units}|

3. STORAGE & DISK SYSTEMS:
   - Disk Access Time           = Seek Time + Rotational Latency + Transfer Time
   - Avg Rotational Latency     = 0.5 * (60 / RPM) seconds
   - Inode Max File Size        = (Direct + Ptr * Blk + Ptr^2 * Blk + Ptr^3 * Blk) * BlkSize
   - Amdahl's Law Speedup       = S = 1 / ((1 - P) + (P / N))
========================================================================================
```

---

### Top 25 Operating Systems Interview Questions & Answers

#### Q1: What is the main difference between a process and a thread?
**Answer:** A process is an independent program in execution with its own separate virtual address space, file descriptors, and PCB. A thread is a lightweight execution unit *within* a process that shares the parent process's address space, code, and data segments, but maintains its own independent Program Counter, CPU registers, and stack.

#### Q2: What is the difference between Preemptive and Non-Preemptive scheduling?
**Answer:** In preemptive scheduling, the OS kernel can forcibly interrupt a currently running process to allocate the CPU to a higher-priority or newly scheduled task (e.g., Round Robin, SRTF). In non-preemptive scheduling, once a process gets the CPU, it runs until it voluntarily terminates or yields for I/O (e.g., FCFS).

#### Q3: What is the Convoy Effect, and which algorithm suffers from it?
**Answer:** The Convoy Effect occurs in First-Come, First-Served (FCFS) scheduling when a long CPU-bound process occupies the CPU for a prolonged duration, forcing numerous short I/O-bound processes behind it to wait, causing severe degradation of CPU and device utilization.

#### Q4: Why is Peterson's Algorithm not sufficient on modern multi-core CPUs?
**Answer:** Modern superscalar multi-core processors perform out-of-order execution and aggressive memory store buffering to optimize performance. Without explicit hardware memory barriers (`mfence`), instruction reordering causes Peterson's algorithm to violate mutual exclusion.

#### Q5: What is the difference between a Mutex and a Binary Semaphore?
**Answer:** A Mutex has strict **ownership**: only the specific thread that acquired (locked) the mutex can release (unlock) it. A Binary Semaphore is a **signaling** primitive with no thread ownership: any thread or interrupt service routine can signal and unblock the semaphore.

#### Q6: What are the 4 Coffman conditions required for a Deadlock?
**Answer:**
1. Mutual Exclusion
2. Hold and Wait
3. No Preemption
4. Circular Wait  
All 4 conditions must hold simultaneously for a deadlock to exist.

#### Q7: What is the Banker's Algorithm, and why isn't it used in real general OS?
**Answer:** Banker's algorithm is a deadlock avoidance algorithm that verifies whether allocating requested resources leaves the system in a "Safe State". It is rarely implemented in general-purpose OS because processes cannot reliably predict their absolute maximum future resource demands in advance, and dynamic matrix calculation adds heavy runtime overhead.

#### Q8: What is Belady's Anomaly? Name an algorithm that exhibits it.
**Answer:** Belady's Anomaly is the phenomenon where increasing the number of physical frames allocated to a process results in an *increase* in the number of page faults for a given reference string. First-In, First-Out (FIFO) exhibits Belady's anomaly. Stack-based algorithms like LRU and OPT are immune.

#### Q9: What is the difference between Internal and External Fragmentation?
**Answer:**
- **Internal Fragmentation:** Memory allocated to a process is slightly larger than the requested size; the unused portion inside the partition/page is wasted (occurs in Paging and Fixed Partitioning).
- **External Fragmentation:** Total free memory is sufficient to satisfy a request, but it is divided into non-contiguous scattered holes (occurs in Segmentation and Variable Partitioning).

#### Q10: How does a Page Fault work under Demand Paging?
**Answer:** When the CPU references a logical page whose Valid-Invalid bit is `0`, a Page Fault interrupt fires. The OS traps into kernel mode, verifies the reference legality, allocates a free frame in physical RAM, reads the missing page from disk swap space into the frame, updates the Page Table entry with the frame number and sets bit to `1`, and restarts the faulting instruction.

#### Q11: What is Thrashing, and how can the OS detect and eliminate it?
**Answer:** Thrashing occurs when a computer spends more time swapping pages into and out of virtual memory than executing actual instructions, causing CPU utilization to collapse toward zero. The OS resolves thrashing using the **Working Set Model** or **Page Fault Frequency (PFF)** by temporarily swapping out entire processes to free frames.

#### Q12: What is the Translation Lookaside Buffer (TLB)?
**Answer:** The TLB is a high-speed hardware associative cache integrated into the MMU that stores recent virtual-to-physical address translations (Page Number $\to$ Frame Number), avoiding the extra memory access to main memory page tables on a cache hit.

#### Q13: What is the difference between User Mode and Kernel Mode?
**Answer:** User Mode (Mode bit = 1) is a restricted execution state where applications cannot execute privileged hardware instructions or access physical memory directly. Kernel Mode (Mode bit = 0) has unrestricted access to all machine instructions, registers, and physical devices.

#### Q14: What is a System Call and how does it execute?
**Answer:** A System Call is a programmatic interface for user-space programs to request privileged kernel services. It triggers a software interrupt (trap) that saves user context, switches the CPU mode bit to Kernel Mode (0), executes the kernel service handler via the System Call Table, and returns execution in User Mode.

#### Q15: What is a Zombie Process, and how does it differ from an Orphan Process?
**Answer:** A Zombie process has completed execution (`exit()`), but its exit status remains in the kernel process table because its parent hasn't called `wait()`. An Orphan process has a parent that terminated before it; the orphan is adopted by PID 1 (`init` / `systemd`), which automatically reaps it.

#### Q16: Explain Starvation vs Deadlock.
**Answer:** In a Deadlock, two or more processes are permanently blocked waiting for resources held by each other; none can proceed (CPU utilization = 0%). In Starvation, a process is ready to execute, but is continuously bypassed by the scheduler due to scheduling bias or high-priority competition.

#### Q17: What is Priority Inversion, and what is its standard fix?
**Answer:** Priority Inversion occurs when a high-priority process is blocked waiting for a lock held by a low-priority process, and a medium-priority process preempts the low-priority process, indirectly causing the high-priority task to stall indefinitely. It is resolved using the **Priority Inheritance Protocol**, where the low-priority lock holder temporarily inherits the high priority until releasing the lock.

#### Q18: What is the difference between Paging and Segmentation?
**Answer:** Paging divides memory into fixed-size physical blocks (pages and frames) transparent to the programmer, eliminating external fragmentation. Segmentation divides memory into variable-sized logical units (functions, stack, heap) matching the programmer's view, but suffers from external fragmentation.

#### Q19: How does the UNIX Inode calculate maximum file size?
**Answer:** An Inode stores 12 Direct block pointers, 1 Single Indirect pointer, 1 Double Indirect pointer, and 1 Triple Indirect pointer. By multiplying the block size by the pointer capacity of each level, the inode can scale to address Terabytes of file data while keeping metadata overhead tiny for small files.

#### Q20: Explain the difference between Hard Links and Soft (Symbolic) Links in Linux.
**Answer:**
- **Hard Link:** A directory entry that points directly to an existing Inode number on the same filesystem. Deleting the original file does not destroy the data until all hard links (reference count = 0) are removed.
- **Soft Link (Symlink):** A special file containing a text pathname pointing to another file. If the target file is moved or deleted, the symlink becomes a broken dangling link. Can span across different filesystems.

#### Q21: What are the differences between Monolithic and Microkernel architectures?
**Answer:** Monolithic kernels run all OS components (scheduler, memory manager, file systems, device drivers) inside a single privileged address space, offering superior performance but vulnerability to driver crashes. Microkernels run only bare essential services (IPC, low-level scheduling) in kernel space, running drivers and filesystems as isolated user-space processes for extreme fault isolation.

#### Q22: What is Direct Memory Access (DMA)?
**Answer:** DMA is a hardware mechanism where a specialized controller transfers blocks of data directly between I/O devices and physical memory without routing every byte through the CPU, freeing the CPU to execute user computation concurrently.

#### Q23: What is Spooling?
**Answer:** Spooling (Simultaneous Peripheral Operations On-Line) is an I/O technique where data intended for a slow peripheral (like a printer) is written to a temporary disk buffer queue, allowing the generating application to complete immediately without waiting for the physical device.

#### Q24: What is the difference between RAID 0, RAID 1, and RAID 5?
**Answer:**
- RAID 0: Block striping without parity. High speed, zero fault tolerance (tolerates 0 failures).
- RAID 1: Complete disk mirroring. 100% capacity overhead, tolerates 1 disk failure per pair.
- RAID 5: Block striping with distributed parity. Requires $\ge 3$ disks, capacity is $(N-1)$, tolerates 1 disk failure.

#### Q25: What is the difference between Type-1 and Type-2 Hypervisors?
**Answer:** A Type-1 (Bare-Metal) hypervisor runs directly on the host computer's physical hardware without any underlying operating system (e.g., VMware ESXi, KVM, Xen). A Type-2 (Hosted) hypervisor runs as a software application on top of a conventional host operating system (e.g., VirtualBox, VMware Workstation).
""")

    full_text = "\n\n".join(sections)
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(full_text)
    print(f"Generated Markdown at: {output_path}")
    print(f"Total lines: {len(full_text.splitlines())}")
    print(f"Total size: {len(full_text.encode('utf-8'))} bytes")

if __name__ == "__main__":
    create_os_markdown()

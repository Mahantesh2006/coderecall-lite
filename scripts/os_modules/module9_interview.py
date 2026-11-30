# Module 9: Top 25 High-Yield Operating Systems Interview Questions & Answers

def get_module_9():
    return """
<div class="page-divider"></div>
<div class="chapter-header" id="mod9">9. Top 25 High-Yield Interview Questions &amp; Answers</div>

<p>
This section compiles the 25 most frequently asked technical interview and university examination questions on Operating Systems:
</p>

<div class="subsection-header">Q1: What is the fundamental difference between a Process and a Thread?</div>
<p>
<strong>Answer:</strong> A process is an independent program in execution with its own isolated virtual address space, memory segments (code, data, heap, stack), file descriptors, and PCB. A thread is a lightweight execution unit <em>within</em> a process that shares the parent process's address space, heap, and open files, but maintains its own private Program Counter, CPU registers, and stack.
</p>

<div class="subsection-header">Q2: What is the difference between Preemptive and Non-Preemptive scheduling?</div>
<p>
<strong>Answer:</strong> In preemptive scheduling, the OS kernel can forcibly interrupt a running process (e.g., when a higher-priority task arrives or a time quantum expires in Round Robin). In non-preemptive scheduling, once a process is allocated the CPU, it runs until it voluntarily terminates or blocks for I/O (e.g., FCFS).
</p>

<div class="subsection-header">Q3: What is the Convoy Effect, and which algorithm suffers from it?</div>
<p>
<strong>Answer:</strong> The Convoy Effect occurs in First-Come, First-Served (FCFS) scheduling when a long CPU-bound process monopolizes the CPU, forcing numerous short I/O-bound processes to wait behind it, causing severe degradation of CPU and device utilization.
</p>

<div class="subsection-header">Q4: Why does Peterson's Algorithm fail on modern multi-core CPUs without memory barriers?</div>
<p>
<strong>Answer:</strong> Modern superscalar multi-core processors perform aggressive out-of-order execution and store buffering to optimize performance. Without explicit hardware memory fences (e.g., <code>mfence</code>), instruction reordering causes Peterson's algorithm to violate mutual exclusion.
</p>

<div class="subsection-header">Q5: What is the difference between a Mutex and a Binary Semaphore?</div>
<p>
<strong>Answer:</strong> A Mutex has strict <strong>ownership</strong>: only the thread that locked the mutex can unlock it. A Binary Semaphore is a <strong>signaling</strong> mechanism with no ownership: any thread or interrupt handler can call <code>signal()</code> to unblock waiting threads.
</p>

<div class="subsection-header">Q6: What are the 4 Coffman conditions required for a Deadlock?</div>
<p>
<strong>Answer:</strong> (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, and (4) Circular Wait. All four conditions must hold simultaneously for a deadlock to exist.
</p>

<div class="subsection-header">Q7: What is the Banker's Algorithm, and why is it rarely used in general-purpose OS?</div>
<p>
<strong>Answer:</strong> Banker's algorithm is a deadlock avoidance algorithm that ensures the system never enters an unsafe state. It is rarely implemented in general-purpose OS because applications cannot accurately predict their maximum future resource demands in advance, and dynamic matrix calculation adds heavy runtime overhead.
</p>

<div class="subsection-header">Q8: What is Belady's Anomaly? Name an algorithm that exhibits it.</div>
<p>
<strong>Answer:</strong> Belady's Anomaly is the phenomenon where increasing the number of physical page frames allocated to a process increases the total number of page faults. First-In, First-Out (FIFO) exhibits Belady's anomaly. Stack-based algorithms like LRU and OPT are immune.
</p>

<div class="subsection-header">Q9: What is the difference between Internal and External Fragmentation?</div>
<p>
<strong>Answer:</strong> Internal fragmentation occurs when allocated memory is larger than requested, leaving wasted space inside the partition (occurs in Paging and Fixed Partitioning). External fragmentation occurs when total free memory is sufficient to satisfy a request, but is divided into scattered non-contiguous holes (occurs in Segmentation and Dynamic Partitioning).
</p>

<div class="subsection-header">Q10: How does a Page Fault work under Demand Paging?</div>
<p>
<strong>Answer:</strong> When the CPU references a logical page whose Valid-Invalid bit is <code>0</code>, the MMU raises a Page Fault interrupt. The OS traps into kernel mode, verifies the reference legality, allocates a free physical frame in RAM, reads the missing page from disk swap space into the frame, updates the Page Table entry with the frame number and sets bit to <code>1</code>, and restarts the faulting instruction.
</p>

<div class="subsection-header">Q11: What is Thrashing, and how can the OS detect and eliminate it?</div>
<p>
<strong>Answer:</strong> Thrashing occurs when a computer spends more time swapping pages into and out of virtual memory than executing actual instructions, collapsing CPU utilization. The OS resolves thrashing using the <strong>Working Set Model</strong> or <strong>Page Fault Frequency (PFF)</strong> by temporarily swapping out entire processes to free frames.
</p>

<div class="subsection-header">Q12: What is the Translation Lookaside Buffer (TLB)?</div>
<p>
<strong>Answer:</strong> The TLB is a fast hardware associative cache integrated into the MMU that caches recent virtual-to-physical address translations (Page Number &rarr; Frame Number), avoiding extra physical RAM page table lookups on a cache hit.
</p>

<div class="subsection-header">Q13: What is the difference between User Mode and Kernel Mode?</div>
<p>
<strong>Answer:</strong> User Mode (Mode bit = 1) is a restricted execution state where applications cannot execute privileged hardware instructions or access physical memory directly. Kernel Mode (Mode bit = 0) has unrestricted access to all machine instructions, registers, and physical devices.
</p>

<div class="subsection-header">Q14: What is a System Call and how does it execute?</div>
<p>
<strong>Answer:</strong> A System Call is a programmatic interface for user-space programs to request privileged kernel services. It triggers a software trap that saves user registers, switches the CPU mode bit to Kernel Mode (0), executes the kernel service handler via the System Call Table, and returns in User Mode.
</p>

<div class="subsection-header">Q15: What is a Zombie Process vs an Orphan Process?</div>
<p>
<strong>Answer:</strong> A Zombie process has completed execution (<code>exit()</code>), but its entry remains in the kernel process table because its parent hasn't called <code>wait()</code>. An Orphan process has a parent that terminated before it; the orphan is adopted by PID 1 (<code>systemd</code>/<code>init</code>), which automatically reaps it.
</p>

<div class="subsection-header">Q16: Explain Starvation vs Deadlock.</div>
<p>
<strong>Answer:</strong> In a Deadlock, processes are permanently blocked waiting for resources held by each other; none can proceed (CPU utilization = 0%). In Starvation, a process is ready to execute, but is continuously bypassed by the scheduler due to scheduling bias or high-priority competition.
</p>

<div class="subsection-header">Q17: What is Priority Inversion, and what is its standard fix?</div>
<p>
<strong>Answer:</strong> Priority Inversion occurs when a high-priority process is blocked waiting for a lock held by a low-priority process, and a medium-priority process preempts the low-priority process, indirectly stalling the high-priority task. Resolved using the <strong>Priority Inheritance Protocol</strong>, where the low-priority lock holder temporarily inherits the high priority until releasing the lock.
</p>

<div class="subsection-header">Q18: What is the difference between Paging and Segmentation?</div>
<p>
<strong>Answer:</strong> Paging divides memory into fixed-size physical blocks (pages/frames) transparent to the programmer, eliminating external fragmentation. Segmentation divides memory into variable-sized logical units (functions, stack, heap) matching the programmer's view, but suffers from external fragmentation.
</p>

<div class="subsection-header">Q19: How does the UNIX Inode calculate maximum file size?</div>
<p>
<strong>Answer:</strong> An Inode stores 12 Direct pointers, 1 Single Indirect pointer, 1 Double Indirect pointer, and 1 Triple Indirect pointer. Multiplying block size by the pointer capacity of each level enables the inode to scale to address Terabytes while keeping metadata overhead tiny for small files.
</p>

<div class="subsection-header">Q20: Explain Hard Links vs Soft (Symbolic) Links in Linux.</div>
<p>
<strong>Answer:</strong> A Hard Link is a directory entry that points directly to an existing Inode number on the same filesystem; deleting the original file does not delete the data until all hard links are removed. A Soft Link is a special file containing a text pathname pointing to another file; if the target is moved or deleted, it becomes a broken dangling link.
</p>

<div class="subsection-header">Q21: What is the difference between Monolithic and Microkernel architectures?</div>
<p>
<strong>Answer:</strong> Monolithic kernels run all OS services (scheduler, VFS, memory manager, drivers) inside a single privileged address space, offering top performance but vulnerability to driver crashes. Microkernels run only bare essential services (IPC, basic scheduling) in kernel space, running drivers and filesystems as isolated user-space processes for extreme fault isolation.
</p>

<div class="subsection-header">Q22: What is Direct Memory Access (DMA)?</div>
<p>
<strong>Answer:</strong> DMA is a hardware mechanism where a specialized controller transfers blocks of data directly between I/O devices and physical memory without routing every byte through the CPU, freeing the CPU to execute user computation concurrently.
</p>

<div class="subsection-header">Q23: What is Spooling?</div>
<p>
<strong>Answer:</strong> Spooling (Simultaneous Peripheral Operations On-Line) intercepts data intended for a slow peripheral (like a printer) and buffers it in a temporary disk queue, allowing the generating application to complete immediately without waiting for the physical hardware.
</p>

<div class="subsection-header">Q24: What is the difference between RAID 0, RAID 1, and RAID 5?</div>
<p>
<strong>Answer:</strong> RAID 0 stripes data across disks without parity for speed (0 fault tolerance). RAID 1 mirrors data completely across disks (100% capacity overhead, tolerates 1 failure per pair). RAID 5 stripes data with distributed parity across &ge; 3 disks, providing fault tolerance for 1 disk failure with capacity of $(N - 1)$ disks.
</p>

<div class="subsection-header">Q25: What is the difference between Type-1 and Type-2 Hypervisors?</div>
<p>
<strong>Answer:</strong> A Type-1 (Bare-Metal) hypervisor runs directly on the host hardware without an underlying host OS (e.g., VMware ESXi, KVM, Xen). A Type-2 (Hosted) hypervisor runs as a software application on top of a conventional host OS (e.g., VirtualBox, VMware Workstation).
</p>
"""

# Module 5: Multithreading and Concurrency Models

def get_module_5():
    return """
<div class="page-divider"></div>
<div class="chapter-header" id="mod5">5. Multithreading</div>

<div class="section-header">5.1 Operating System | Thread</div>
<p>
A <strong>Thread</strong> (or <em>Lightweight Process &ndash; LWP</em>) is the basic unit of CPU utilization. It comprises a Thread ID, a Program Counter (PC), a CPU register set, and a private call stack. It shares its code section, data section, heap, and operating system resources (such as open files and signals) with other threads belonging to the same parent process.
</p>

<div class="subsection-header">Thread Architecture: Shared vs Private Elements</div>
<table>
  <thead>
    <tr>
      <th>Memory Component</th>
      <th>Private to Each Individual Thread</th>
      <th>Shared Across All Threads in Process</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Thread Identifier (TID)</strong></td>
      <td>Yes (Unique integer per thread)</td>
      <td>No</td>
    </tr>
    <tr>
      <td><strong>Program Counter (PC)</strong></td>
      <td>Yes (Tracks current instruction execution)</td>
      <td>No</td>
    </tr>
    <tr>
      <td><strong>CPU Register State</strong></td>
      <td>Yes (Private working registers)</td>
      <td>No</td>
    </tr>
    <tr>
      <td><strong>Call Stack &amp; Local Variables</strong></td>
      <td>Yes (Private activation frames)</td>
      <td>No</td>
    </tr>
    <tr>
      <td><strong>Text / Code Segment</strong></td>
      <td>No</td>
      <td>Yes (All threads execute the same binary)</td>
    </tr>
    <tr>
      <td><strong>Data &amp; BSS Segments (Globals)</strong></td>
      <td>No</td>
      <td>Yes (Accessible and mutable by all threads)</td>
    </tr>
    <tr>
      <td><strong>Heap Memory</strong></td>
      <td>No</td>
      <td>Yes (Dynamic memory shared globally)</td>
    </tr>
    <tr>
      <td><strong>Open Files &amp; Sockets</strong></td>
      <td>No</td>
      <td>Yes (Shared file descriptor table)</td>
    </tr>
  </tbody>
</table>

<div class="section-header">5.2 User Level vs Kernel Level Threads</div>
<table>
  <thead>
    <tr>
      <th>Comparison Dimension</th>
      <th>User-Level Threads (ULT)</th>
      <th>Kernel-Level Threads (KLT)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Management &amp; Creation</strong></td>
      <td>Managed entirely by user-space runtime thread library (e.g., Green Threads, GNU Pth) without kernel intervention.</td>
      <td>Managed directly by the operating system kernel via system calls (e.g., Linux <code>clone()</code>, Windows threads).</td>
    </tr>
    <tr>
      <td><strong>Context Switching Overhead</strong></td>
      <td>Extremely fast; requires no user-to-kernel mode switch (few CPU clock cycles).</td>
      <td>Slower; requires a full hardware mode switch and register flush via kernel trap.</td>
    </tr>
    <tr>
      <td><strong>Blocking System Calls</strong></td>
      <td>If one thread executes a blocking system call (e.g., disk I/O), the kernel blocks the <em>entire process</em>, stalling all threads.</td>
      <td>If one thread blocks, the kernel can freely schedule another thread of the same process on the CPU.</td>
    </tr>
    <tr>
      <td><strong>Multi-Core Parallelism</strong></td>
      <td>Cannot achieve true multi-core hardware parallelism; the kernel schedules the process as a single entity on one core.</td>
      <td>Kernel can schedule different threads of the same process onto distinct physical CPU cores simultaneously.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">5.3 Process-Based and Thread-Based Multitasking</div>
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
      <td>Heavier; multiple independent programs run concurrently (e.g., Web Browser + IDE).</td>
      <td>Lighter; concurrent execution streams within a single application (e.g., IDE syntax highlighter + autosave).</td>
    </tr>
    <tr>
      <td><strong>Address Space</strong></td>
      <td>Each process possesses its own isolated virtual memory space.</td>
      <td>All threads share the identical memory space, heap, and global data of parent process.</td>
    </tr>
    <tr>
      <td><strong>Context Switch Overhead</strong></td>
      <td>High overhead (saves registers, changes page tables, invalidates TLB cache).</td>
      <td>Low overhead (saves only program counter, stack pointer, and working CPU registers).</td>
    </tr>
    <tr>
      <td><strong>Communication</strong></td>
      <td>Requires explicit Inter-Process Communication (IPC pipes, sockets, shared memory).</td>
      <td>Direct memory reads and writes to shared global/heap variables.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">5.4 Multi Threading Models</div>
<p>
The relationship between user-space threads and kernel-scheduled execution entities is established via three models:
</p>

<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-purple">Many-to-One Model: N User Threads &rarr; 1 Kernel Thread</div>
  </div>
  <div class="diagram-row">
    <div class="diagram-node node-green">One-to-One Model: 1 User Thread &harr; 1 Kernel Thread (Linux, Windows)</div>
  </div>
  <div class="diagram-row">
    <div class="diagram-node node-blue">Many-to-Many / Two-Level: M User Threads &rarr; N Kernel Threads (M &ge; N)</div>
  </div>
  <div class="diagram-caption">Figure 5.1: Threading Relationship Architecture Models</div>
</div>

<ul>
  <li><strong>Many-to-One Model:</strong> Maps many user-level threads to a single kernel thread. Thread management is fast in user space, but an entire process blocks if one thread issues a blocking system call, and true multi-core parallelism is impossible.</li>
  <li><strong>One-to-One Model:</strong> Maps each user thread directly to a kernel thread. Provides true multi-core parallelism and prevents blocking cascade. However, creating a user thread incurs kernel creation overhead. <strong>Used by modern Linux (NPTL) and Windows NT.</strong></li>
  <li><strong>Many-to-Many Model:</strong> Multiplexes many user-level threads onto an equal or smaller number of kernel threads. Developers can create unlimited user threads while the kernel schedules them across multi-core processors without blocking cascades.</li>
</ul>

<div class="section-header">5.5 Benefits of Multithreading</div>
<ul>
  <li><strong>Enhanced Responsiveness:</strong> Interactive GUI applications remain responsive to user input while background worker threads handle lengthy disk, database, or network I/O.</li>
  <li><strong>Efficient Resource Sharing:</strong> Threads naturally share memory and open files without complex IPC configuration.</li>
  <li><strong>Economy &amp; Scalability:</strong> Thread creation and context switching are 10 to 30 times faster than process creation.</li>
  <li><strong>Multiprocessor Architecture Utilization:</strong> Concurrently running threads scale directly across multiple physical CPU hardware cores.</li>
</ul>

<div class="subsection-header">Amdahl’s Law for Multiprocessor Scaling</div>
<div class="math-block">
  \text{Speedup } S = \frac{1}{(1 - P) + \frac{P}{N}}
</div>
<p>
Where $P$ is the parallelizable fraction of the application and $N$ is the number of processor cores. If 20% of an application is strictly serial ($P = 0.80$), the maximum theoretical speedup on an infinite number of cores ($N \to \infty$) can never exceed $1 / 0.20 = 5\times$.
</p>

<div class="subsection-header">POSIX Threads (Pthreads) C Program: Multi-Threaded Summation with Mutex</div>
<div class="code-container">
  <div class="code-title">posix_multithreading.c &bull; Safe Multi-Threaded Accumulator</div>
  <pre class="code-block">
#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;pthread.h&gt;

#define NUM_THREADS 4
#define ITERATIONS  100000

long long global_counter = 0;
pthread_mutex_t counter_mutex;

void *worker_thread(void *arg) {
    int thread_id = *(int *)arg;

    for (int i = 0; i &lt; ITERATIONS; i++) {
        pthread_mutex_lock(&amp;counter_mutex);
        global_counter++; // Protected critical section
        pthread_mutex_unlock(&amp;counter_mutex);
    }

    printf("Thread %d finished work.\\n", thread_id);
    pthread_exit(NULL);
}

int main(void) {
    pthread_t threads[NUM_THREADS];
    int thread_ids[NUM_THREADS];

    pthread_mutex_init(&amp;counter_mutex, NULL);

    for (int i = 0; i &lt; NUM_THREADS; i++) {
        thread_ids[i] = i + 1;
        pthread_create(&amp;threads[i], NULL, worker_thread, &amp;thread_ids[i]);
    }

    for (int i = 0; i &lt; NUM_THREADS; i++) {
        pthread_join(threads[i], NULL);
    }

    pthread_mutex_destroy(&amp;counter_mutex);

    printf("Expected Counter: %lld\\n", (long long)NUM_THREADS * ITERATIONS);
    printf("Final Counter:    %lld\\n", global_counter);

    return 0;
}
  </pre>
  <div class="output-box">
Thread 1 finished work.
Thread 2 finished work.
Thread 3 finished work.
Thread 4 finished work.
Expected Counter: 400000
Final Counter:    400000
  </div>
</div>

<div class="section-header">5.6 Practice Quiz: Multithreading</div>

<div class="quiz-card">
  <div class="quiz-header">Q1: Which of the following resources is strictly PRIVATE to each individual thread within a process?</div>
  <ul class="quiz-options">
    <li>(A) Global Variables</li>
    <li>(B) Open File Descriptors</li>
    <li>(C) Program Counter and Call Stack</li>
    <li>(D) Heap Memory</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (C)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Every thread maintains its own Program Counter (to track instruction execution) and private call stack (for local variables and function activation records). All threads share the heap, global data, and open file descriptors.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q2: In the Many-to-One multithreading model, what happens when a single user thread issues a blocking I/O system call?</div>
  <ul class="quiz-options">
    <li>(A) Only that thread is blocked; other user threads continue executing</li>
    <li>(B) The entire process is blocked by the kernel</li>
    <li>(C) The thread is migrated to another CPU core</li>
    <li>(D) A segmentation fault is generated</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> In the Many-to-One model, the kernel is unaware of individual user threads and manages the process as a single execution entity. If one thread blocks on an I/O system call, the kernel blocks the entire process.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q3: Which threading model is used by the modern Linux operating system (via NPTL)?</div>
  <ul class="quiz-options">
    <li>(A) Many-to-One</li>
    <li>(B) One-to-One</li>
    <li>(C) Many-to-Many</li>
    <li>(D) Two-Level Model</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Linux uses the One-to-One threading model (Native POSIX Thread Library - NPTL), where each user thread created via <code>pthread_create()</code> maps directly to a kernel task created via the <code>clone()</code> system call.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q4: According to Amdahl’s Law, if 25% of a program is strictly sequential, what is the maximum speedup achievable with 100 processor cores?</div>
  <ul class="quiz-options">
    <li>(A) 25x</li>
    <li>(B) 4x</li>
    <li>(C) 3.88x</li>
    <li>(D) 100x</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (C)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Using Amdahl's Law: $S = \frac{1}{(1 - P) + \frac{P}{N}} = \frac{1}{0.25 + \frac{0.75}{100}} = \frac{1}{0.25 + 0.0075} = \frac{1}{0.2575} \approx 3.88\times$. Even with infinite cores ($N \to \infty$), speedup can never exceed $1 / 0.25 = 4\times$.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q5: Why is thread context switching significantly faster than process context switching?</div>
  <ul class="quiz-options">
    <li>(A) Threads do not use CPU registers</li>
    <li>(B) Thread switching does not require changing virtual memory page tables or invalidating the TLB cache</li>
    <li>(C) Threads run strictly in kernel mode</li>
    <li>(D) Threads do not require scheduling algorithms</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Since all threads of a process share the same virtual address space, a thread context switch does not modify the page table base register (CR3 in x86), avoiding costly Translation Lookaside Buffer (TLB) cache flushes.
  </div>
</div>
"""

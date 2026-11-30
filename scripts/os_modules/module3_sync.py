# Module 3: Process Synchronization

def get_module_3():
    return """
<div class="page-divider"></div>
<div class="chapter-header" id="mod3">3. Process Synchronization</div>

<div class="section-header">3.1 Inter Process Communication (IPC)</div>
<p>
Concurrent processes executing in an operating system may be <em>independent</em> (cannot affect or be affected by other processes) or <em>cooperating</em> (share data or state). Cooperating processes require <strong>Inter-Process Communication (IPC)</strong> mechanisms:
</p>

<table>
  <thead>
    <tr>
      <th>Dimension</th>
      <th>Shared Memory Architecture</th>
      <th>Message Passing Architecture</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Core Mechanism</strong></td>
      <td>Processes map a common region of physical RAM into their respective virtual address spaces.</td>
      <td>Processes communicate by exchanging discrete message packets through kernel mailboxes or message queues.</td>
    </tr>
    <tr>
      <td><strong>Kernel Involvement</strong></td>
      <td>Kernel is involved only during initial setup (<code>shmget()</code>, <code>shmat()</code>). Subsequent reads and writes occur at hardware memory bus speed.</td>
      <td>Kernel is invoked on every single communication transaction (<code>send()</code>, <code>recv()</code> system calls).</td>
    </tr>
    <tr>
      <td><strong>Speed &amp; Throughput</strong></td>
      <td>Maximum speed; zero data copying between kernel and user space.</td>
      <td>Slower; requires buffer copying from user memory to kernel buffer to receiver memory.</td>
    </tr>
    <tr>
      <td><strong>Synchronization Responsibility</strong></td>
      <td>The programmer must explicitly synchronize concurrent access (using mutexes or semaphores) to prevent race conditions.</td>
      <td>Synchronization is handled naturally by the kernel's queue semantics (blocking sends/receives).</td>
    </tr>
    <tr>
      <td><strong>Distributed Systems</strong></td>
      <td>Cannot span physical machine boundaries without distributed shared memory (DSM).</td>
      <td>Naturally extends across computer networks (e.g., sockets, RPC, MPI).</td>
    </tr>
  </tbody>
</table>

<div class="section-header">3.2 Process Synchronization</div>
<p>
When multiple concurrent processes read and write shared data structures without coordination, the final system state depends unpredictably on the exact chronological order of CPU instruction interleaving. <strong>Process Synchronization</strong> provides mechanisms to guarantee predictable, consistent, and orderly execution of cooperating processes.
</p>

<div class="section-header">3.3 Race Condition</div>
<p>
A <strong>Race Condition</strong> occurs when two or more concurrent execution threads access shared mutable data simultaneously, and the final outcome depends on the timing or interleaving of their execution.
</p>
<p>
Consider a shared integer variable <code>counter = 5</code> accessed concurrently by a Producer (executing <code>counter++</code>) and a Consumer (executing <code>counter--</code>):
</p>
<div class="code-container">
  <div class="code-title">Low-Level Assembly Trace of Counter Race Condition</div>
  <pre class="code-block">
/* Producer Process (counter++) */           /* Consumer Process (counter--) */
P1: register1 = counter;  // reg1 = 5
P2: register1 = reg1 + 1; // reg1 = 6
--- [CONTEXT SWITCH TO CONSUMER] ---
                                            C1: register2 = counter;  // reg2 = 5
                                            C2: register2 = reg2 - 1; // reg2 = 4
--- [CONTEXT SWITCH TO PRODUCER] ---
P3: counter = register1;  // counter = 6
--- [CONTEXT SWITCH TO CONSUMER] ---
                                            C3: counter = register2;  // counter = 4!
  </pre>
</div>
<p>
Even though one increment and one decrement were performed, <code>counter</code> becomes <code>4</code> (or <code>6</code>), corrupting data integrity.
</p>

<div class="section-header">3.4 Critical Section</div>
<p>
A <strong>Critical Section</strong> is a segment of code where a process accesses and modifies shared resources (shared memory, files, databases). To ensure correctness, any solution to the Critical Section Problem must satisfy three mandatory criteria:
</p>

<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-green">1. Mutual Exclusion</div>
    <div class="diagram-node node-blue">2. Progress</div>
    <div class="diagram-node node-amber">3. Bounded Waiting</div>
  </div>
  <div class="diagram-caption">Figure 3.1: The Three Mandatory Criteria for Solving Critical Section Problems</div>
</div>

<ol>
  <li><strong>Mutual Exclusion (Mandatory):</strong> If process $P_i$ is executing in its critical section, no other process can execute in its critical section simultaneously.</li>
  <li><strong>Progress (Mandatory):</strong> If no process is executing in its critical section and some processes wish to enter, only those processes not executing in their remainder sections can participate in deciding who enters next, and this selection cannot be postponed indefinitely.</li>
  <li><strong>Bounded Waiting (Mandatory):</strong> There must exist a bound on the number of times other processes are allowed to enter their critical sections after a process has made a request to enter and before that request is granted, preventing indefinite starvation.</li>
</ol>

<div class="section-header">3.5 Solutions to Process Synchronization Problems</div>
<p>
Approaches to solving synchronization fall into three architectural categories:
</p>
<ul>
  <li><strong>Software Solutions:</strong> Algorithmic coordination using shared variables (Peterson's, Dekker's, Bakery algorithms). Pure software, requiring no special CPU hardware support.</li>
  <li><strong>Hardware-Assisted Solutions:</strong> Atomic CPU machine instructions (Test-and-Set, Compare-and-Swap).</li>
  <li><strong>Operating System &amp; Language Primitives:</strong> Kernel semaphores, mutex locks, and programming language monitors.</li>
</ul>

<div class="section-header">3.6 Peterson’s Algorithm</div>
<p>
<strong>Peterson's Algorithm</strong> is a classic software-based solution for two concurrent processes ($P_0$ and $P_1$). It uses two shared variables:
</p>
<ul>
  <li><code>bool flag[2]</code>: <code>flag[i] = true</code> indicates process $P_i$ wants to enter its critical section.</li>
  <li><code>int turn</code>: Indicates whose turn it is to enter if both processes compete simultaneously.</li>
</ul>

<div class="code-container">
  <div class="code-title">peterson_algorithm.c &bull; Two-Process Mutual Exclusion</div>
  <pre class="code-block">
#include &lt;stdbool.h&gt;

bool flag[2] = {false, false};
int turn = 0;

void process(int i) {
    int j = 1 - i; // Other process index

    while (true) {
        /* Entry Section */
        flag[i] = true;              // Declare intention to enter
        turn = j;                    // Politely offer turn to other process

        /* Busy wait while other process wants to enter and it's their turn */
        while (flag[j] &amp;&amp; turn == j) {
            /* Spin / Wait */
        }

        /* --- CRITICAL SECTION BEGIN --- */
        // Access shared data safely here
        /* --- CRITICAL SECTION END --- */

        /* Exit Section */
        flag[i] = false;             // Relinquish request

        /* Remainder Section */
        // Non-critical operations
    }
}
  </pre>
  <div class="explanation-box">
    <strong>Formal Proof of Correctness:</strong><br>
    &bull; <strong>Mutual Exclusion:</strong> For both $P_0$ and $P_1$ to be in their critical sections simultaneously, both <code>flag[0] == true</code> and <code>flag[1] == true</code> must hold, and the <code>while</code> loops must both exit. But <code>turn</code> is a scalar that cannot be <code>0</code> and <code>1</code> at the same time. The last process to update <code>turn</code> is forced to wait, ensuring only one enters.<br>
    &bull; <strong>Progress &amp; Bounded Waiting:</strong> If $P_j$ is not in its critical section (<code>flag[j] == false</code>), $P_i$ enters immediately without waiting. Furthermore, $P_i$ will enter after at most one turn of $P_j$, guaranteeing bounded waiting.
  </div>
</div>

<div class="section-header">3.7 Dekker’s Algorithm</div>
<p>
<strong>Dekker's Algorithm</strong> was the first known provably correct software solution for the two-process critical section problem (developed by Dutch mathematician Th. J. Dekker in 1965). Like Peterson's, it maintains <code>flag[2]</code> and <code>turn</code>, but when contention occurs, a process temporarily sets its flag to <code>false</code> while waiting for the turn variable to match its ID before reasserting its request, resolving livelock.
</p>

<div class="section-header">3.8 Bakery Algorithm</div>
<p>
Developed by Leslie Lamport, the <strong>Bakery Algorithm</strong> generalizes mutual exclusion to $N$ concurrent processes. It models a traditional bakery where arriving customers take a numbered ticket:
</p>
<ul>
  <li>Each process $P_i$ takes a ticket: <code>number[i] = 1 + max(number[0], ..., number[n-1])</code>.</li>
  <li>Processes enter the critical section in strict ascending order of ticket numbers.</li>
  <li>If two processes select identical ticket numbers simultaneously, ties are broken lexicographically using their unique Process IDs: $(a, b) < (c, d)$ if $a < c$, or if $a == c$ and $b < d$.</li>
</ul>

<div class="section-header">3.9 Hardware Based Solutions</div>
<p>
Modern superscalar multi-core CPUs reorder memory operations, breaking pure software solutions without hardware barriers. Modern operating systems leverage hardware-guaranteed <strong>Atomic Instructions</strong> that execute in a single clock cycle without preemption:
</p>

<div class="subsection-header">1. Test-and-Set Lock (TSL)</div>
<div class="code-container">
  <div class="code-title">tsl_hardware_lock.c &bull; Atomic Test-and-Set Spinlock</div>
  <pre class="code-block">
/* Hardware atomic primitive (executed as single indivisible CPU instruction) */
bool TestAndSet(bool *target) {
    bool rv = *target;
    *target = true;
    return rv;
}

/* Mutual Exclusion Implementation */
bool lock = false;

void critical_section_wrapper(void) {
    while (TestAndSet(&amp;lock)) {
        /* Busy wait (Spinlock) */
    }

    /* --- CRITICAL SECTION --- */

    lock = false; /* Release lock */
}
  </pre>
</div>

<div class="subsection-header">2. Compare-and-Swap (CAS)</div>
<p>
Atomic instruction <code>CompareAndSwap(int *value, int expected, int new_value)</code> updates <code>*value</code> to <code>new_value</code> only if <code>*value == expected</code>, returning the original value. Serves as the foundation for modern lock-free data structures.
</p>

<div class="section-header">3.10 Semaphores</div>
<p>
Introduced by Edsger Dijkstra, a <strong>Semaphore</strong> $S$ is a protected integer variable accessed exclusively through two atomic, indivisible primitives:
</p>
<ul>
  <li><strong><code>wait(S)</code> / <code>P(S)</code> (from Dutch <em>proberen</em>, to test):</strong> Decrements $S$. If $S \le 0$, the calling process is blocked.</li>
  <li><strong><code>signal(S)</code> / <code>V(S)</code> (from Dutch <em>verhogen</em>, to increment):</strong> Increments $S$. If processes are blocked on $S$, one is unblocked.</li>
</ul>

<div class="subsection-header">Semaphore Implementation Without Busy Waiting (Block and Wakeup)</div>
<div class="code-container">
  <div class="code-title">kernel_semaphore.c &bull; Non-Busy-Waiting Semaphore Structure</div>
  <pre class="code-block">
typedef struct {
    int value;
    struct process *wait_queue; /* Queue of PCBs blocked on this semaphore */
} semaphore;

void wait(semaphore *S) {
    S-&gt;value--;
    if (S-&gt;value &lt; 0) {
        /* Add calling process PCB to S-&gt;wait_queue */
        /* block(); // Put process to sleep in WAITING state */
    }
}

void signal(semaphore *S) {
    S-&gt;value++;
    if (S-&gt;value &lt;= 0) {
        /* Remove process P from S-&gt;wait_queue */
        /* wakeup(P); // Move process to READY state */
    }
}
  </pre>
  <div class="explanation-box">
    <strong>Key Principle:</strong> When <code>S-&gt;value</code> is negative, its absolute magnitude $|S\text{-&gt;value}|$ indicates the exact number of processes currently blocked in the sleep queue.
  </div>
</div>

<div class="section-header">3.11 Mutex vs. Semaphore</div>
<table>
  <thead>
    <tr>
      <th>Comparison Parameter</th>
      <th>Mutex (Mutual Exclusion Lock)</th>
      <th>Semaphore (Counting / Binary)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Core Nature</strong></td>
      <td>A <strong>Locking</strong> mechanism with strict ownership semantics.</td>
      <td>A <strong>Signaling</strong> mechanism with integer counter semantics.</td>
    </tr>
    <tr>
      <td><strong>Ownership</strong></td>
      <td><strong>Strict Ownership:</strong> Only the exact thread that acquired the mutex can release it.</td>
      <td><strong>No Ownership:</strong> Any thread or interrupt handler can call <code>signal()</code> to unblock waiting threads.</td>
    </tr>
    <tr>
      <td><strong>Value Domain</strong></td>
      <td>Binary state only (Locked: 0, Unlocked: 1).</td>
      <td>Binary (0, 1) or Counting (0 to $N$, representing $N$ available resource units).</td>
    </tr>
    <tr>
      <td><strong>Typical Use Case</strong></td>
      <td>Protecting a shared critical section data structure.</td>
      <td>Producer-Consumer synchronization, resource pooling, signaling completion.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">3.12 Monitors</div>
<p>
A <strong>Monitor</strong> is a high-level programming language construct (encapsulated in Java, C#, Ada) that provides automatic mutual exclusion. Only one thread can execute any monitor procedure at any given moment. Coordination among threads is achieved via <strong>Condition Variables</strong> supporting two operations:
</p>
<ul>
  <li><code>x.wait()</code>: The calling thread suspends execution and releases the monitor lock until signaled.</li>
  <li><code>x.signal()</code>: Resumes exactly one suspended thread waiting on condition variable <code>x</code>.</li>
</ul>

<div class="section-header">3.13 Priority Inversion</div>
<p>
<strong>Priority Inversion</strong> occurs when a high-priority process ($H$) is blocked waiting for a lock held by a low-priority process ($L$), and an intermediate medium-priority process ($M$) preempts $L$, indirectly blocking $H$ indefinitely.
</p>
<div class="academic-note">
  <strong>The Mars Pathfinder Bug (1997):</strong> A high-priority information bus thread was starved because a medium-priority communications task preempted a low-priority meteorological task holding the bus mutex. Resolved using the <strong>Priority Inheritance Protocol</strong>: process $L$ temporarily inherits the high priority of $H$ until it releases the shared lock.
</div>

<div class="section-header">3.14 Classical IPC Problems</div>

<div class="subsection-header">1. Producer-Consumer (Bounded Buffer) Problem</div>
<div class="code-container">
  <div class="code-title">producer_consumer.c &bull; Semaphore-Based Bounded Buffer</div>
  <pre class="code-block">
#define BUFFER_SIZE 8

semaphore mutex = 1;       // Protects buffer read/write operations
semaphore empty = BUFFER_SIZE; // Tracks empty slots in buffer
semaphore full  = 0;       // Tracks filled slots containing data

void producer(void) {
    while (true) {
        item data = produce_item();

        wait(&amp;empty);  // Wait for available buffer slot
        wait(&amp;mutex);  // Acquire exclusive buffer access

        insert_into_buffer(data);

        signal(&amp;mutex); // Release exclusive access
        signal(&amp;full);  // Signal consumers that data is ready
    }
}

void consumer(void) {
    while (true) {
        wait(&amp;full);   // Wait for available data
        wait(&amp;mutex);  // Acquire exclusive buffer access

        item data = remove_from_buffer();

        signal(&amp;mutex); // Release exclusive access
        signal(&amp;empty); // Signal producers that slot is freed

        consume_item(data);
    }
}
  </pre>
</div>

<div class="subsection-header">2. Readers-Writers Problem</div>
<p>
Multiple concurrent readers may read shared data simultaneously without conflict, but a writer requires exclusive access. Implemented with semaphores <code>rw_mutex = 1</code>, <code>mutex = 1</code>, and an integer <code>read_count = 0</code>.
</p>

<div class="subsection-header">3. Dining Philosophers Problem</div>
<p>
Five philosophers sit around a circular table with five chopsticks. Each philosopher alternates between thinking and eating, requiring both adjacent chopsticks to eat. If all philosophers pick up their left chopstick simultaneously, circular wait occurs, causing deadlock. <strong>Solution:</strong> Asymmetric strategy (odd-numbered philosophers pick up left chopstick first, even-numbered pick up right chopstick first).
</p>

<div class="section-header">3.15 Practice Quiz: Process Synchronization</div>

<div class="quiz-card">
  <div class="quiz-header">Q1: Which of the following is NOT a mandatory requirement for a valid solution to the Critical Section Problem?</div>
  <ul class="quiz-options">
    <li>(A) Mutual Exclusion</li>
    <li>(B) Progress</li>
    <li>(C) Bounded Waiting</li>
    <li>(D) Strict Priority Inversion Prevention</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (D)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> The three formal mandatory requirements defined by Dijkstra and modern operating systems are Mutual Exclusion, Progress, and Bounded Waiting. Priority inversion prevention is an operating system scheduling policy optimization, not a defining criterion of the critical section problem.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q2: How does a Mutex differ fundamentally from a Binary Semaphore?</div>
  <ul class="quiz-options">
    <li>(A) A Mutex can have integer values up to $N$, while a binary semaphore cannot</li>
    <li>(B) A Mutex enforces strict thread ownership (only the lock holder can unlock it), whereas a semaphore has no ownership</li>
    <li>(C) Semaphores use busy-waiting while mutexes never spin</li>
    <li>(D) A Mutex can only be used between separate processes, not threads</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> A Mutex is an ownership lock: only the thread that acquired it may release it. A Binary Semaphore is a signaling primitive: any thread or interrupt handler can call <code>signal()</code> to unblock waiting threads.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q3: In a non-busy-waiting counting semaphore implementation, what does a negative semaphore value of $-k$ signify?</div>
  <ul class="quiz-options">
    <li>(A) There are $k$ resource instances currently available</li>
    <li>(B) There are $k$ processes currently blocked in the semaphore's wait queue</li>
    <li>(C) A deadlock has occurred across $k$ processes</li>
    <li>(D) The semaphore has malfunctioned and overflowed</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> In Dijkstra's block-and-wakeup semaphore implementation, when <code>S.value</code> is negative, its magnitude $|S\text{.value}|$ represents the exact number of processes suspended in the wait queue waiting for a resource.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q4: The Priority Inheritance Protocol is specifically designed to resolve which operating system issue?</div>
  <ul class="quiz-options">
    <li>(A) Belady's Anomaly</li>
    <li>(B) Convoy Effect</li>
    <li>(C) Priority Inversion</li>
    <li>(D) External Fragmentation</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (C)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Priority Inheritance raises the priority of a low-priority thread holding a lock to match that of the highest-priority thread blocked waiting for that lock, preventing intermediate medium-priority threads from preempting it.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q5: Which algorithm provides a provably correct mutual exclusion solution for $N$ concurrent processes without specialized hardware?</div>
  <ul class="quiz-options">
    <li>(A) Peterson's Algorithm</li>
    <li>(B) Lamport's Bakery Algorithm</li>
    <li>(C) Test-and-Set Lock</li>
    <li>(D) Dekker's Algorithm</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Lamport's Bakery Algorithm generalizes software mutual exclusion to $N$ processes using customer ticket numbering and lexicographical comparison. Peterson's and Dekker's algorithms are designed for two processes.
  </div>
</div>
"""

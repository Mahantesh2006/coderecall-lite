# Module 4: Deadlock in Operating Systems

def get_module_4():
    return """
<div class="page-divider"></div>
<div class="chapter-header" id="mod4">4. Deadlock</div>

<div class="section-header">4.1 Introduction to Deadlock</div>
<p>
A <strong>Deadlock</strong> is a state where a set of concurrent processes are permanently blocked because each process holds a resource and is waiting for another resource held by another process in the same set. None of the processes can execute, yield resources, or make forward progress.
</p>

<div class="subsection-header">The 4 Coffman Necessary Conditions for Deadlock</div>
<p>
Deadlock can arise if and only if all four conditions hold simultaneously in the system:
</p>
<ol>
  <li><strong>Mutual Exclusion:</strong> At least one resource must be held in a non-shareable mode; only one process can hold it at any given moment.</li>
  <li><strong>Hold and Wait:</strong> A process must currently hold at least one resource while waiting to acquire additional resources currently held by other processes.</li>
  <li><strong>No Preemption:</strong> Resources cannot be forcibly preempted from a holding process; resources can only be released voluntarily by the process after task completion.</li>
  <li><strong>Circular Wait:</strong> A closed loop of processes $\{P_0, P_1, \dots, P_n\}$ exists such that $P_0$ waits for a resource held by $P_1$, $P_1$ waits for $P_2$, and $P_n$ waits for $P_0$.</li>
</ol>

<div class="section-header">4.2 Resource Allocation Graph (RAG)</div>
<p>
A <strong>Resource Allocation Graph (RAG)</strong> is a directed graph $G = (V, E)$ used to visually and mathematically model system resource allocation:
</p>
<ul>
  <li><strong>Vertices ($V$):</strong> Partitioned into Process nodes $P = \{P_1, P_2, \dots, P_n\}$ (represented by circles) and Resource nodes $R = \{R_1, R_2, \dots, R_m\}$ (represented by rectangles containing dots for instances).</li>
  <li><strong>Request Edge ($P_i \to R_j$):</strong> Process $P_i$ has requested an instance of resource $R_j$ and is currently waiting.</li>
  <li><strong>Assignment Edge ($R_j \to P_i$):</strong> An instance of resource $R_j$ has been allocated to process $P_i$.</li>
</ul>

<div class="academic-note">
  <strong>Theorem on RAG and Deadlocks:</strong><br>
  1. If the Resource Allocation Graph contains <strong>no cycles</strong>, the system is <strong>strictly deadlock-free</strong>.<br>
  2. If the graph contains a <strong>cycle</strong> and all resources have <strong>single instances</strong>, a <strong>deadlock definitely exists</strong>.<br>
  3. If the graph contains a <strong>cycle</strong> but resources contain <strong>multiple instances</strong>, a cycle is a <em>necessary but not sufficient</em> condition (deadlock <em>may</em> exist).
</div>

<div class="section-header">4.3 Deadlock Handling</div>
<p>
Operating systems handle deadlocks using one of four strategies:
</p>
<table>
  <thead>
    <tr>
      <th>Strategy</th>
      <th>Operating Mechanism</th>
      <th>Pros &amp; Cons</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Deadlock Ignorance (Ostrich Algorithm)</strong></td>
      <td>The OS ignores the problem completely, assuming deadlocks occur so infrequently that the cost of prevention is unjustified. If a deadlock occurs, the system is manually rebooted.</td>
      <td>Zero runtime overhead; maximum speed. Used by Linux, Windows, and macOS for general user processes.</td>
    </tr>
    <tr>
      <td><strong>Deadlock Prevention</strong></td>
      <td>Imposes system constraints that mathematically eliminate at least one of the 4 Coffman conditions before execution.</td>
      <td>Guaranteed deadlock-free; causes poor device utilization and low throughput.</td>
    </tr>
    <tr>
      <td><strong>Deadlock Avoidance</strong></td>
      <td>Dynamically inspects resource requests at runtime. Grants a request only if the resulting state is guaranteed to be a <strong>Safe State</strong> (e.g., Banker's Algorithm).</td>
      <td>Requires advance knowledge of maximum resource demands; runtime computational overhead.</td>
    </tr>
    <tr>
      <td><strong>Deadlock Detection &amp; Recovery</strong></td>
      <td>Allows deadlocks to occur freely. Periodically runs a detection algorithm and initiates recovery procedures.</td>
      <td>High resource utilization; runtime detection cost and expensive process aborts/rollbacks.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">4.4 Deadlock Prevention</div>
<p>
Deadlock prevention invalidates at least one of the 4 Coffman conditions:
</p>
<ul>
  <li><strong>Eliminating Mutual Exclusion:</strong> Make resources shareable (e.g., read-only files). However, intrinsic hardware resources like printers and tape drives cannot be shared. <em>Spooling</em> virtualizes non-shareable devices.</li>
  <li><strong>Eliminating Hold and Wait:</strong> Require processes to request and receive all resources up front before execution, or require a process to release all currently held resources before requesting new ones. Causes poor resource utilization and starvation of large jobs.</li>
  <li><strong>Eliminating No Preemption:</strong> If a process holding resources requests an unavailable resource, all of its held resources are preempted and placed on the available list. The process restarts when all resources become available. Suitable only for easily saveable/restorable states (CPU registers, RAM pages).</li>
  <li><strong>Eliminating Circular Wait:</strong> Impose a global total ordering function $F: R \to \mathbb{N}$ across all resource types. A process can only request resource $R_j$ if $F(R_j) > F(R_i)$ for all resources $R_i$ it currently holds. <strong>This is the most practical and widely implemented prevention strategy.</strong></li>
</ul>

<div class="section-header">4.5 Banker’s Algorithm for Deadlock Avoidance</div>
<p>
Developed by Edsger Dijkstra, the <strong>Banker’s Algorithm</strong> ensures the system never enters an <em>Unsafe State</em>:
</p>
<ul>
  <li><strong>Safe State:</strong> A state where there exists at least one <strong>Safe Sequence</strong> $\langle P_1, P_2, \dots, P_n \rangle$ such that for each $P_i$, its maximum remaining needs can be satisfied by current available resources plus resources held by all preceding processes $P_j$ ($j < i$).</li>
  <li><strong>Unsafe State:</strong> Not necessarily deadlocked, but may lead to deadlock if all processes demand their maximum resources simultaneously.</li>
</ul>

<div class="subsection-header">Banker's Safety Algorithm Numerical Example</div>
<p>
Consider 5 processes ($P_0$ to $P_4$) and 3 resource types ($A, B, C$) with total instances $(10, 5, 7)$:
</p>

<table>
  <thead>
    <tr>
      <th>Process</th>
      <th>Allocation ($A, B, C$)</th>
      <th>Max Demand ($A, B, C$)</th>
      <th>Need = Max &minus; Alloc ($A, B, C$)</th>
      <th>Available ($A, B, C$)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>$P_0$</td>
      <td>(0, 1, 0)</td>
      <td>(7, 5, 3)</td>
      <td>(7, 4, 3)</td>
      <td><strong>Initial: (3, 3, 2)</strong></td>
    </tr>
    <tr>
      <td>$P_1$</td>
      <td>(2, 0, 0)</td>
      <td>(3, 2, 2)</td>
      <td><strong>(1, 2, 2) &le; Available</strong></td>
      <td>&mdash;</td>
    </tr>
    <tr>
      <td>$P_2$</td>
      <td>(3, 0, 2)</td>
      <td>(9, 0, 2)</td>
      <td>(6, 0, 0)</td>
      <td>&mdash;</td>
    </tr>
    <tr>
      <td>$P_3$</td>
      <td>(2, 1, 1)</td>
      <td>(2, 2, 2)</td>
      <td>(0, 1, 1)</td>
      <td>&mdash;</td>
    </tr>
    <tr>
      <td>$P_4$</td>
      <td>(0, 0, 2)</td>
      <td>(4, 3, 3)</td>
      <td>(4, 3, 1)</td>
      <td>&mdash;</td>
    </tr>
  </tbody>
</table>

<div class="explanation-box">
  <strong>Execution Trace:</strong><br>
  1. $P_1$ has $\text{Need} = (1, 2, 2) \le \text{Available} (3, 3, 2)$. $P_1$ runs to completion and releases resources. New $\text{Available} = (3, 3, 2) + (2, 0, 0) = (5, 3, 2)$.<br>
  2. $P_3$ has $\text{Need} = (0, 1, 1) \le (5, 3, 2)$. $P_3$ executes and releases. New $\text{Available} = (5, 3, 2) + (2, 1, 1) = (7, 4, 3)$.<br>
  3. $P_4$ has $\text{Need} = (4, 3, 1) \le (7, 4, 3)$. $P_4$ executes and releases. New $\text{Available} = (7, 4, 3) + (0, 0, 2) = (7, 4, 5)$.<br>
  4. $P_0$ has $\text{Need} = (7, 4, 3) \le (7, 4, 5)$. $P_0$ executes and releases. New $\text{Available} = (7, 4, 5) + (0, 1, 0) = (7, 5, 5)$.<br>
  5. $P_2$ has $\text{Need} = (6, 0, 0) \le (7, 5, 5)$. $P_2$ completes.<br>
  <strong>Safe Sequence:</strong> $\langle P_1, P_3, P_4, P_0, P_2 \rangle$. The system is in a strictly Safe State.
</div>

<div class="section-header">4.6 Deadlock Detection And Recovery</div>
<p>
If prevention or avoidance is not enforced, the OS must periodically detect and recover from deadlocks:
</p>
<ul>
  <li><strong>Single-Instance Resources:</strong> Construct a <strong>Wait-For Graph (WFG)</strong> by collapsing resource nodes. A directed edge $P_i \to P_j$ exists if $P_i$ is waiting for $P_j$ to release a resource. <em>A cycle in the Wait-For Graph indicates a deadlock</em> ($O(V^2)$ via Depth-First Search).</li>
  <li><strong>Multiple-Instance Resources:</strong> Use a matrix detection algorithm similar to Banker's Safety Algorithm, checking if outstanding requests can be satisfied.</li>
  <li><strong>Deadlock Recovery:</strong>
    <ul>
      <li><strong>Process Termination:</strong> Abort all deadlocked processes, or abort one process at a time until the deadlock cycle is broken (based on priority, CPU time consumed, remaining time).</li>
      <li><strong>Resource Preemption:</strong> Select a victim process, preempt its resources, rollback to a safe checkpoint, and ensure <em>starvation prevention</em> (limit how many times the same victim is chosen).</li>
    </ul>
  </li>
</ul>

<div class="section-header">4.7 Starvation, and Livelock</div>
<table>
  <thead>
    <tr>
      <th>Dimension</th>
      <th>Deadlock</th>
      <th>Starvation</th>
      <th>Livelock</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Process State</strong></td>
      <td><strong>Blocked / Waiting</strong> indefinitely for unavailable resources.</td>
      <td><strong>Ready</strong> to execute, but perpetually bypassed by scheduler.</td>
      <td><strong>Running / Active</strong>, continuously executing code.</td>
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
      <td>Unfair scheduling policies or continuous arrival of higher-priority tasks.</td>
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

<div class="section-header">4.8 Methods of Resource Allocation &amp; Program for Deadlock-Free Condition</div>
<p>
In an operating system where $n$ concurrent processes share $m$ identical instances of a resource, and each process has a maximum requirement of $k$ instances, the system is <strong>guaranteed deadlock-free</strong> if and only if:
</p>
<div class="math-block">
  m &ge; n &times; (k &minus; 1) + 1
</div>
<p>
<strong>Proof:</strong> In the worst-case allocation, each of the $n$ processes holds $(k - 1)$ resources and is waiting for 1 more. The total resources allocated is $n(k - 1)$. If the system has 1 additional resource available ($+ 1$), at least one process can receive its $k$-th resource, run to completion, release all $k$ resources, and allow all remaining processes to finish.
</p>

<div class="code-container">
  <div class="code-title">deadlock_free_verifier.c &bull; Mathematical Deadlock-Free Condition Checker</div>
  <pre class="code-block">
#include &lt;stdio.h&gt;
#include &lt;stdbool.h&gt;

/*
 * Verifies if system with n processes, each requiring at most k resources,
 * is guaranteed deadlock-free given m available resource units.
 */
bool is_deadlock_free(int n, int m, int k) {
    int min_required_resources = n * (k - 1) + 1;
    return (m &gt;= min_required_resources);
}

int main(void) {
    int processes = 3;
    int max_demand_per_process = 4;
    int available_resources = 10;

    printf("=== Deadlock-Free Condition Verification ===\\n");
    printf("Number of Processes (n): %d\\n", processes);
    printf("Max Demand per Process (k): %d\\n", max_demand_per_process);
    printf("Available Resource Units (m): %d\\n", available_resources);

    int min_m = processes * (max_demand_per_process - 1) + 1;
    printf("Theoretical Minimum Resources Required: %d\\n", min_m);

    if (is_deadlock_free(processes, available_resources, max_demand_per_process)) {
        printf("Result: System is GUARANTEED DEADLOCK-FREE!\\n");
    } else {
        printf("Result: System MAY DEADLOCK under worst-case requests!\\n");
    }

    return 0;
}
  </pre>
  <div class="output-box">
=== Deadlock-Free Condition Verification ===
Number of Processes (n): 3
Max Demand per Process (k): 4
Available Resource Units (m): 10
Theoretical Minimum Resources Required: 10
Result: System is GUARANTEED DEADLOCK-FREE!
  </div>
</div>

<div class="section-header">4.9 Practice Quiz: Deadlock</div>

<div class="quiz-card">
  <div class="quiz-header">Q1: Which of the following is NOT one of Coffman's four necessary conditions for deadlock?</div>
  <ul class="quiz-options">
    <li>(A) Mutual Exclusion</li>
    <li>(B) Hold and Wait</li>
    <li>(C) Preemption Allowed</li>
    <li>(D) Circular Wait</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (C)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> The condition is <em>No Preemption</em> (resources cannot be forcibly taken away). If preemption is allowed, deadlocks cannot persist.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q2: In a Resource Allocation Graph, what does the presence of a directed cycle guarantee when resources have single instances?</div>
  <ul class="quiz-options">
    <li>(A) Deadlock is guaranteed to exist</li>
    <li>(B) Deadlock may or may not exist</li>
    <li>(C) The system is in a safe state</li>
    <li>(D) Starvation has occurred</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (A)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> For single-instance resource systems, a cycle in the RAG is both a necessary and sufficient condition for deadlock. For multi-instance systems, a cycle is necessary but not sufficient.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q3: How does establishing a global total ordering of all resource types prevent deadlocks?</div>
  <ul class="quiz-options">
    <li>(A) It eliminates the Mutual Exclusion condition</li>
    <li>(B) It eliminates the Circular Wait condition</li>
    <li>(C) It eliminates the Hold and Wait condition</li>
    <li>(D) It forces resource preemption</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Imposing a strict linear ordering function $F: R \to \mathbb{N}$ and requiring processes to request resources in strictly ascending order mathematically prevents circular dependency loops, eliminating Circular Wait.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q4: What is the minimum number of resource units required to guarantee deadlock-free execution for 4 processes, each needing at most 3 units?</div>
  <ul class="quiz-options">
    <li>(A) 8</li>
    <li>(B) 9</li>
    <li>(C) 12</li>
    <li>(D) 10</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Using the formula $m \ge n(k - 1) + 1$: with $n = 4$ and $k = 3$, $m \ge 4(3 - 1) + 1 = 4(2) + 1 = 9$ resource units.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q5: What is the key behavioral difference between Deadlock and Livelock?</div>
  <ul class="quiz-options">
    <li>(A) In deadlock processes consume 100% CPU; in livelock CPU is 0%</li>
    <li>(B) In deadlock processes are in Blocked state (0% CPU); in livelock processes are actively running (100% CPU) without progress</li>
    <li>(C) Deadlock can be resolved by aging; livelock cannot</li>
    <li>(D) Deadlock affects threads; livelock affects only hardware</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> In a deadlock, processes are suspended in the Waiting/Blocked state consuming 0% CPU. In livelock, processes actively execute and consume 100% CPU cycles spinning and modifying internal states without making functional progress.
  </div>
</div>
"""

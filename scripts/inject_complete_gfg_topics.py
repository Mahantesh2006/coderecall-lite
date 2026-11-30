import re

def update_build_script():
    file_path = r"c:\Users\vinne\Documents\CodeRecall\scripts\build_academic_os_notes.py"
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # 1. Section 3 additions: Dekker's & Bakery Algorithm + Classic IPC Problems (Readers-Writers, Dining Philosophers, Sleeping Barber)
    section_3_addition = """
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
"""

    # 2. Classic IPC Problems addition after Producer-Consumer in Section 3
    classic_ipc_addition = """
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
"""

    # 3. Section 8 additions: Free Space Management, Spooling vs Buffering, and SSTF C++ code
    section_8_addition = """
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

    cout &lt;&lt; "Initial Head Position: " &lt;&lt; initialHead &lt;&lt; "\\n";
    cout &lt;&lt; "SSTF Seek Sequence:    " &lt;&lt; initialHead;
    for (int cyl : seekSequence) {
        cout &lt;&lt; " -&gt; " &lt;&lt; cyl;
    }
    cout &lt;&lt; "\\nTotal Head Movements (Seek Count): " &lt;&lt; totalSeekCount &lt;&lt; " cylinders\\n";
    cout &lt;&lt; "Average Seek Distance:              " &lt;&lt; (float)totalSeekCount / n &lt;&lt; " cylinders\\n";
}

int main() {
    vector&lt;int&gt; diskRequests = {98, 183, 37, 122, 14, 124, 65, 67};
    int initialHead = 53;

    cout &lt;&lt; "Simulating SSTF Disk Arm Scheduling...\\n\\n";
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
"""

    # Inject into content
    # Replace before Section 3.4
    target_3_4 = '<div class="section-header">3.4 Mutexes and Semaphores</div>'
    if target_3_4 in content and "Dekker's Algorithm" not in content:
        content = content.replace(target_3_4, section_3_addition + "\n" + target_3_4)
        print("Injected Dekker & Bakery into Section 3.")

    # Replace after Section 3.5 explanation
    target_3_end = '<div class="section-header">3.5 Classic Problem: Producer-Consumer (Bounded Buffer)</div>'
    # Find explanation box of 3.5
    exp_3_5 = '3. The condition variable <code>not_empty</code> puts the consumer to sleep when the buffer has zero elements, eliminating wasteful busy-waiting CPU spinning.\n</div>'
    if exp_3_5 in content and "Classic Synchronization Problem 2" not in content:
        content = content.replace(exp_3_5, exp_3_5 + "\n" + classic_ipc_addition)
        print("Injected Classic IPC problems into Section 3.")

    # Replace in Section 8 before Chapter 9
    ch9_target = '<div class="chapter-header">9. RAID ARCHITECTURES AND FAULT TOLERANCE</div>'
    if ch9_target in content and "simulateSSTF" not in content:
        content = content.replace(ch9_target, section_8_addition + "\n" + ch9_target)
        print("Injected Free Space, Spooling & SSTF Program into Section 8.")

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content)
    print("Updated build_academic_os_notes.py successfully.")

if __name__ == "__main__":
    update_build_script()

# Module 7: Disk Management, Storage, and I/O Systems

def get_module_7():
    return """
<div class="page-divider"></div>
<div class="chapter-header" id="mod7">7. Disk Management</div>

<div class="section-header">7.1 File Systems</div>
<p>
A <strong>File System</strong> provides structured, persistent storage for user data and programs. A <em>File</em> is a contiguous logical address space abstraction representing a collection of related records.
</p>
<ul>
  <li><strong>File Attributes:</strong> Name, Identifier (unique inode/file number), File Type, Location (device and block pointer), Size, Protection/Permissions (read, write, execute bits), Timestamps (creation, modification, access).</li>
  <li><strong>File Operations:</strong> <code>create()</code>, <code>open()</code>, <code>read()</code>, <code>write()</code>, <code>lseek()</code> (repositioning pointer), <code>unlink()</code> / <code>delete()</code>, <code>truncate()</code>.</li>
  <li><strong>File Types &amp; Magic Numbers:</strong> The OS identifies file types using file extensions or <em>Magic Numbers</em>: initial bytes of the file binary (e.g., <code>0x7F 'E' 'L' 'F'</code> for Linux ELF executables, <code>0x89 'P' 'N' 'G'</code> for PNG images, <code>0x25 'P' 'D' 'F'</code> for PDF files).</li>
</ul>

<div class="section-header">7.2 Unix File System (UFS) &amp; Inode Architecture</div>
<p>
The Unix File System disk partition is structured into four functional zones:
</p>
<ol>
  <li><strong>Boot Block:</strong> Contains the bootstrap loader code to boot the OS.</li>
  <li><strong>Super Block:</strong> Stores filesystem metadata: total block count, free block count, inode table size, block size (e.g., 4 KB).</li>
  <li><strong>Inode Table:</strong> An array of <strong>Index Nodes (Inodes)</strong>. Each file is uniquely represented by an Inode number.</li>
  <li><strong>Data Blocks:</strong> The storage region containing actual file contents and directory files.</li>
</ol>

<div class="subsection-header">UNIX Inode Structure and Maximum File Size Derivation</div>
<p>
A standard UNIX Inode contains file metadata and 15 disk block pointers:
</p>
<ul>
  <li><strong>12 Direct Pointers:</strong> Point directly to the first 12 data blocks of the file.</li>
  <li><strong>1 Single Indirect Pointer:</strong> Points to an index block containing pointers to data blocks.</li>
  <li><strong>1 Double Indirect Pointer:</strong> Points to an index block containing pointers to single indirect index blocks.</li>
  <li><strong>1 Triple Indirect Pointer:</strong> Points to an index block pointing to double indirect blocks.</li>
</ul>

<div class="diagram-wrapper">
  <div class="diagram-node node-purple">UNIX Inode Structure (15 Block Pointers)</div>
  <div class="diagram-arrow">&darr;</div>
  <div class="diagram-row">
    <div class="diagram-node node-green">12 Direct Pointers &rarr; [Data Blk 0 .. 11]</div>
    <div class="diagram-node node-blue">Single Indirect &rarr; [Index Blk] &rarr; [Data Blks]</div>
  </div>
  <div class="diagram-row">
    <div class="diagram-node node-amber">Double Indirect &rarr; [Index] &rarr; [Index Blks] &rarr; [Data Blks]</div>
    <div class="diagram-node node-purple">Triple Indirect &rarr; [Index] &rarr; [Index] &rarr; [Index] &rarr; [Data Blks]</div>
  </div>
  <div class="diagram-caption">Figure 7.1: Multi-Level Hierarchical UNIX Inode Pointers Architecture</div>
</div>

<div class="academic-note">
  <strong>Maximum File Size Calculation:</strong><br>
  Assume Block Size = 4 KB ($2^{12}$ bytes) and Disk Pointer Size = 4 bytes ($2^2$ bytes).<br>
  Number of pointers per index block = $4096 / 4 = 1024 = 2^{10}$ pointers.<br>
  &bull; Direct Capacity: $12 \times 4\text{ KB} = 48\text{ KB}$.<br>
  &bull; Single Indirect: $1024 \times 4\text{ KB} = 4\text{ MB}$.<br>
  &bull; Double Indirect: $1024^2 \times 4\text{ KB} = 4\text{ GB}$.<br>
  &bull; Triple Indirect: $1024^3 \times 4\text{ KB} = 4\text{ TB}$.<br>
  <strong>Total Theoretical File Size:</strong> $\approx 4\text{ TB} + 4\text{ GB} + 4\text{ MB} + 48\text{ KB} \approx 4\text{ TB}$.
</div>

<div class="section-header">7.3 File Directory | Path Name</div>
<p>
Directories map human-readable file names to internal Inode numbers.
</p>
<ul>
  <li><strong>Absolute Path Name:</strong> Defines file location starting from the root directory (<code>/</code> in UNIX or <code>C:\</code> in Windows). Unique and independent of current working directory (e.g., <code>/home/vinne/Documents/notes.txt</code>).</li>
  <li><strong>Relative Path Name:</strong> Defines file location starting from the Current Working Directory (CWD). Uses symbols <code>.</code> (current directory) and <code>..</code> (parent directory) (e.g., <code>./notes.txt</code> or <code>../scripts/run.py</code>).</li>
</ul>

<div class="section-header">7.4 Structures of Directory</div>
<ul>
  <li><strong>Single-Level Directory:</strong> All files reside in a single directory. Simple; suffers from name collisions and zero user isolation.</li>
  <li><strong>Two-Level Directory:</strong> Root directory branches into distinct Master File Directories (MFDs) per user. Solves collision between users; prevents sharing.</li>
  <li><strong>Tree-Structured Directory:</strong> Arbitrary nesting of subdirectories. Clean organizational hierarchy; standard in modern OS.</li>
  <li><strong>Acyclic-Graph Directory:</strong> Allows directories to share subdirectories and files via hard links and symbolic links. Requires reference counting to prevent dangling pointers.</li>
  <li><strong>Implementation:</strong>
    <ul>
      <li><em>Linear List:</em> Directory entries stored sequentially. Linear search time ($O(N)$).</li>
      <li><em>Hash Table:</em> Hash function maps file names directly to directory entries. Near-constant lookup time ($O(1)$).</li>
    </ul>
  </li>
</ul>

<div class="section-header">7.5 File Allocation Methods</div>
<table>
  <thead>
    <tr>
      <th>Allocation Method</th>
      <th>Architectural Mechanism</th>
      <th>Advantages</th>
      <th>Disadvantages</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Contiguous Allocation</strong></td>
      <td>Each file occupies a contiguous set of consecutive physical disk blocks.</td>
      <td>Maximum sequential and direct read/write performance; minimal disk head movement.</td>
      <td>Suffers from severe <strong>External Fragmentation</strong>; file size cannot expand dynamically.</td>
    </tr>
    <tr>
      <td><strong>Linked List Allocation</strong></td>
      <td>Each disk block contains data and a pointer to the next block in the file.</td>
      <td>Zero external fragmentation; files can grow indefinitely without compaction.</td>
      <td>No direct/random access (requires $O(N)$ traversal); pointer overhead consumes disk space; pointer corruption loses data.</td>
    </tr>
    <tr>
      <td><strong>File Allocation Table (FAT)</strong></td>
      <td>Pointers from all disk blocks are cached into a centralized table (FAT) loaded into physical RAM.</td>
      <td>Enables fast random access by scanning the table in RAM rather than seeking on disk.</td>
      <td>FAT table consumes substantial RAM; scaling issues for massive multi-terabyte drives.</td>
    </tr>
    <tr>
      <td><strong>Indexed Allocation</strong></td>
      <td>Each file possesses a dedicated <strong>Index Block</strong> containing pointers to all its data blocks.</td>
      <td>Direct access without external fragmentation; flexible dynamic file growth.</td>
      <td>Index block overhead wastes space for tiny files; large files require multi-level indexing.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">7.6 File Access Methods</div>
<ul>
  <li><strong>Sequential Access:</strong> Information is processed in order, one record after another (e.g., compilers, audio players). Read advances pointer: <code>read_next()</code>.</li>
  <li><strong>Direct / Random Access:</strong> Records can be read or written in any arbitrary order by specifying the relative block number (e.g., relational databases, key-value stores). Uses <code>lseek(fd, offset, SEEK_SET)</code>.</li>
  <li><strong>Indexed Sequential Access (ISAM):</strong> Builds an index over sorted sequential records, combining direct search of index with sequential scanning of blocks.</li>
</ul>

<div class="section-header">7.7 Secondary Memory Architecture &amp; Hard Disk Drive (HDD)</div>
<p>
Secondary storage retains data permanently across power loss. A traditional magnetic Hard Disk Drive consists of:
</p>
<ul>
  <li><strong>Platters:</strong> Circular rigid magnetic disks spinning on a central spindle at high speeds (5400, 7200, 10000, 15000 RPM).</li>
  <li><strong>Tracks &amp; Sectors:</strong> Platters are divided into concentric circular rings called <strong>Tracks</strong>, which are subdivided into 512-byte or 4 KB <strong>Sectors</strong>.</li>
  <li><strong>Cylinder:</strong> The set of all tracks across all platter surfaces at a given read/write head position.</li>
  <li><strong>Read/Write Head:</strong> Flies nanometers above the spinning surface mounted on a mechanical actuator arm.</li>
</ul>

<div class="math-block">
  \text{Total Disk Access Time} = \text{Seek Time} + \text{Rotational Latency} + \text{Transfer Time} + \text{Controller Overhead}
</div>
<ul>
  <li><strong>Seek Time:</strong> Time required for the mechanical arm to move the read/write head to the desired cylinder/track (Dominant mechanical latency: 3&ndash;9 ms).</li>
  <li><strong>Rotational Latency:</strong> Time spent waiting for the target sector to rotate underneath the head. Average latency = $\frac{1}{2} \times \frac{60}{\text{RPM}}$ seconds. (At 7200 RPM: $\approx 4.17\text{ ms}$).</li>
  <li><strong>Transfer Time:</strong> Time to transfer data bytes = $\frac{\text{Data Size}}{\text{Transfer Rate}}$.</li>
</ul>

<div class="section-header">7.8 Disk Scheduling Algorithms</div>
<p>
Because Seek Time dominates mechanical disk latency, disk scheduling algorithms order outstanding I/O requests to minimize total head movement:
</p>
<table>
  <thead>
    <tr>
      <th>Algorithm</th>
      <th>Selection Logic</th>
      <th>Trade-offs</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>FCFS (First-Come, First-Served)</strong></td>
      <td>Services requests in strict arrival order.</td>
      <td>Fair; zero starvation; suffers from wild, erratic head oscillations and high seek time.</td>
    </tr>
    <tr>
      <td><strong>SSTF (Shortest Seek Time First)</strong></td>
      <td>Services the request closest to the current head position.</td>
      <td>Substantial seek time reduction; suffers from <strong>Starvation</strong> of distant requests.</td>
    </tr>
    <tr>
      <td><strong>SCAN (Elevator Algorithm)</strong></td>
      <td>Head sweeps continuously across the disk from one end to the other, servicing requests, then reverses.</td>
      <td>Eliminates starvation; provides bounded waiting time; favors middle tracks over edges.</td>
    </tr>
    <tr>
      <td><strong>C-SCAN (Circular SCAN)</strong></td>
      <td>Head sweeps in one direction servicing requests. Upon reaching the end, it returns immediately to start without servicing requests.</td>
      <td>Provides strictly uniform waiting times across all cylinders.</td>
    </tr>
    <tr>
      <td><strong>LOOK / C-LOOK</strong></td>
      <td>Optimized versions of SCAN/C-SCAN that travel only as far as the final request in each direction before reversing.</td>
      <td>Eliminates unnecessary travel to the extreme physical boundaries of the disk.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">7.9 Program for SSTF Disk Scheduling Algorithm</div>
<p>
The following C program implements the Shortest Seek Time First (SSTF) disk scheduling algorithm, calculating the total head movement across a queue of cylinder requests.
</p>

<div class="code-container">
  <div class="code-title">sstf_disk_scheduling.c &bull; Shortest Seek Time First Simulation</div>
  <pre class="code-block">
#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;stdbool.h&gt;
#include &lt;limits.h&gt;

void calculate_sstf(int requests[], int n, int initial_head) {
    int total_head_movement = 0;
    int current_head = initial_head;
    bool visited[n];

    for (int i = 0; i &lt; n; i++) {
        visited[i] = false;
    }

    printf("SSTF Disk Scheduling Execution Trace:\\n");
    printf("Initial Head Position: %d\\n", initial_head);
    printf("Head Movement Path: %d", initial_head);

    for (int count = 0; count &lt; n; count++) {
        int min_seek = INT_MAX;
        int next_index = -1;

        /* Find unvisited request with minimum seek distance */
        for (int i = 0; i &lt; n; i++) {
            if (!visited[i]) {
                int seek = abs(requests[i] - current_head);
                if (seek &lt; min_seek) {
                    min_seek = seek;
                    next_index = i;
                }
            }
        }

        visited[next_index] = true;
        total_head_movement += min_seek;
        current_head = requests[next_index];

        printf(" -&gt; %d", current_head);
    }

    printf("\\n\\nTotal Head Movement: %d cylinders\\n", total_head_movement);
    printf("Average Seek Distance: %.2f cylinders\\n", (float)total_head_movement / n);
}

int main(void) {
    int request_queue[] = {98, 183, 37, 122, 14, 124, 65, 67};
    int n = sizeof(request_queue) / sizeof(request_queue[0]);
    int initial_head = 53;

    calculate_sstf(request_queue, n, initial_head);
    return 0;
}
  </pre>
  <div class="output-box">
SSTF Disk Scheduling Execution Trace:
Initial Head Position: 53
Head Movement Path: 53 -> 65 -> 67 -> 37 -> 14 -> 98 -> 122 -> 124 -> 183

Total Head Movement: 236 cylinders
Average Seek Distance: 29.50 cylinders
  </div>
  <div class="explanation-box">
    <strong>Line-by-Line Breakdown:</strong><br>
    &bull; At initial head position <code>53</code>, the distances are: $|65 - 53| = 12$ (closest), $|67 - 53| = 14$, $|37 - 53| = 16$. SSTF chooses cylinder <code>65</code>.<br>
    &bull; From <code>65</code>, the closest unvisited track is <code>67</code> (distance 2).<br>
    &bull; From <code>67</code>, closest is <code>37</code> (distance 30), then <code>14</code> (distance 23), then reverses toward <code>98</code>, <code>122</code>, <code>124</code>, and <code>183</code>.<br>
    &bull; Total cylinder movements: $12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236$ tracks.
  </div>
</div>

<div class="section-header">7.10 What Exactly Spooling is All About?</div>
<p>
<strong>SPOOLING</strong> stands for <strong>Simultaneous Peripheral Operations On-Line</strong>. It is an operating system I/O technique where data intended for a slow, non-shareable peripheral device (such as a mechanical line printer or punch card reader) is intercepted and written to a temporary disk buffer queue (the <em>Spool</em> directory).
</p>
<div class="diagram-wrapper">
  <div class="diagram-row">
    <div class="diagram-node node-purple">Application 1 (Fast CPU)</div>
    <div class="diagram-arrow">&rarr; Write Print Job &rarr;</div>
    <div class="diagram-node node-blue">Spooler Disk Queue (/var/spool/cups)</div>
  </div>
  <div class="diagram-row">
    <div class="diagram-node node-purple">Application 2 (Fast CPU)</div>
    <div class="diagram-arrow">&rarr; Write Print Job &rarr;</div>
    <div class="diagram-node node-blue">Spooler Disk Queue (/var/spool/cups)</div>
  </div>
  <div class="diagram-arrow">&darr; Background Daemon Reads Sequentially &darr;</div>
  <div class="diagram-row">
    <div class="diagram-node node-green">Physical Hardware Printer (Slow Mechanical Device)</div>
  </div>
  <div class="diagram-caption">Figure 7.2: Spooling Architecture: Virtualizing Dedicated Peripheral Hardware</div>
</div>

<div class="section-header">7.11 Spooling vs Buffering</div>
<table>
  <thead>
    <tr>
      <th>Comparison Parameter</th>
      <th>Spooling</th>
      <th>Buffering</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Storage Medium Used</strong></td>
      <td>Stores temporary data on secondary storage (Hard Disk Drive / SSD).</td>
      <td>Stores temporary data in primary memory (Physical RAM).</td>
    </tr>
    <tr>
      <td><strong>Operational Overlap</strong></td>
      <td>Overlaps the I/O of one job with the computation of <em>different jobs</em>.</td>
      <td>Overlaps the I/O of a job with the computation of the <em>same job</em>.</td>
    </tr>
    <tr>
      <td><strong>Multi-Process Handling</strong></td>
      <td>Can collect simultaneous output from multiple concurrent processes without interleaving.</td>
      <td>Typically handles single data stream matching producer and consumer speeds.</td>
    </tr>
    <tr>
      <td><strong>Hardware Virtualization</strong></td>
      <td>Transforms dedicated, non-shareable devices into virtual shareable devices.</td>
      <td>Matches speed mismatches between producer and consumer components.</td>
    </tr>
  </tbody>
</table>

<div class="section-header">7.12 Free Space Management</div>
<p>
The file system must track unallocated disk blocks using one of four strategies:
</p>
<ul>
  <li><strong>Bit Vector / Bitmap:</strong> Free blocks are represented by 1 bit each (<code>1 = free</code>, <code>0 = allocated</code>). Highly compact and hardware-accelerated via bitwise CPU instructions, but requires contiguous RAM storage.</li>
  <li><strong>Linked Free Space List:</strong> Pointers link all free blocks together on disk. Zero extra RAM overhead, but traversing the list requires slow disk seeks.</li>
  <li><strong>Grouping:</strong> Modifies linked list by storing addresses of $n$ free blocks in the first free block. The first $n-1$ are free, and the $n$-th points to another block of pointers.</li>
  <li><strong>Counting:</strong> Stores the address of the first free block and the number ($n$) of contiguous free blocks following it. Extremely efficient for contiguous allocation.</li>
</ul>

<div class="section-header">7.13 Practice Quiz: Input Output Systems</div>

<div class="quiz-card">
  <div class="quiz-header">Q1: Which component dominates the total access time in traditional magnetic Hard Disk Drives?</div>
  <ul class="quiz-options">
    <li>(A) Transfer Time</li>
    <li>(B) Seek Time</li>
    <li>(C) Rotational Latency</li>
    <li>(D) Controller Overhead</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Seek Time (the time required to mechanically accelerate and position the physical read/write head over the target cylinder) takes 3&ndash;9 milliseconds, dominating electronic transfer and rotational latencies.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q2: Which disk scheduling algorithm is most vulnerable to Starvation of distant cylinders?</div>
  <ul class="quiz-options">
    <li>(A) FCFS</li>
    <li>(B) SSTF</li>
    <li>(C) SCAN</li>
    <li>(D) C-LOOK</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Shortest Seek Time First (SSTF) always services the request closest to the current head. If new requests keep arriving close to the current head position, requests on distant cylinders may be starved indefinitely.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q3: How does Spooling differ fundamentally from Buffering?</div>
  <ul class="quiz-options">
    <li>(A) Spooling uses RAM while buffering uses magnetic tape</li>
    <li>(B) Spooling stores temporary jobs on disk and overlaps I/O of different jobs; buffering uses RAM to overlap I/O and CPU of the same job</li>
    <li>(C) Spooling is implemented purely in hardware; buffering is purely software</li>
    <li>(D) Spooling only applies to network cards</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> Spooling uses disk storage as a buffer queue to manage concurrent I/O from multiple distinct jobs for slow devices like printers. Buffering uses physical RAM to smooth speed differences between CPU and I/O for the same active process.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q4: In a UNIX Inode with 12 direct pointers and 4 KB blocks, what is the maximum file size that can be stored using ONLY the direct pointers?</div>
  <ul class="quiz-options">
    <li>(A) 12 KB</li>
    <li>(B) 48 KB</li>
    <li>(C) 120 KB</li>
    <li>(D) 4 MB</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (B)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> 12 direct pointers point to 12 individual data blocks. With 4 KB per block, $12 \times 4\text{ KB} = 48\text{ KB}$.
  </div>
</div>

<div class="quiz-card">
  <div class="quiz-header">Q5: Which directory structure allows multiple paths and symbolic links to share a single physical file or subdirectory?</div>
  <ul class="quiz-options">
    <li>(A) Single-Level Directory</li>
    <li>(B) Two-Level Directory</li>
    <li>(C) Tree-Structured Directory</li>
    <li>(D) Acyclic-Graph Directory</li>
  </ul>
  <span class="quiz-badge">Correct Answer: (D)</span>
  <div class="quiz-explanation">
    <strong>Explanation:</strong> An Acyclic-Graph directory extends tree structures by allowing directories to share subdirectories and files using hard and soft links without forming circular loops.
  </div>
</div>
"""

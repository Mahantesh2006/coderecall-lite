# Cover Page and Table of Contents Generator for Operating Systems Notes

def get_cover_and_toc(toc_pages=None):
    if toc_pages is None:
        # Default estimated pages
        toc_pages = {
            "m1": 3,
            "m2": 7,
            "m3": 13,
            "m4": 20,
            "m5": 25,
            "m6": 29,
            "m7": 36,
            "m8": 43,
            "m9": 45
        }

    return f"""
<!-- Cover Page -->
<div class="cover-page">
  <div class="cover-title">OPERATING SYSTEMS</div>
  <div class="cover-subtitle">
    Complete Comprehensive Study Notes &amp; Technical Reference Manual<br>
    Covering Architecture, Process Scheduling, Synchronization, Deadlocks,<br>
    Multithreading, Memory Management, Disk Systems, Algorithms &amp; Practice Quizzes
  </div>
  <div class="cover-standard">
    GeeksforGeeks Curriculum Alignment &bull; GATE / Technical Interview Standards
  </div>
  <div class="cover-affiliation">
    Department of Computer Science &amp; Engineering &bull; Systems Architecture Group
  </div>
</div>

<!-- Table of Contents (Page 2) -->
<div class="toc-page">
  <div class="toc-title">Table of Contents</div>

  <div class="toc-item">
    <span class="toc-item-title">1. BASICS OF OPERATING SYSTEMS</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m1", 3)}</span>
  </div>
  <div class="toc-subitem">
    <span>1.1 Introduction to OS &bull; 1.2 Types of OS &bull; 1.3 Kernel in OS &bull; 1.4 System Call &bull; 1.5 System Initialization</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m1", 3)}</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">2. PROCESS SCHEDULING</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m2", 7)}</span>
  </div>
  <div class="toc-subitem">
    <span>2.1 Process Introduction &bull; 2.2 PCB &amp; Process Table &bull; 2.3 Process Management &bull; 2.4 Process States &bull; 2.5 Schedulers</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m2", 7)}</span>
  </div>
  <div class="toc-subitem">
    <span>2.6 CPU Scheduling Algorithms &bull; 2.7 Preemptive vs Non-Preemptive &bull; 2.8 Dispatcher vs Scheduler &bull; 2.9 Starvation &amp; Aging &bull; 2.10 Quiz</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m2", 7)}</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">3. PROCESS SYNCHRONIZATION</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m3", 13)}</span>
  </div>
  <div class="toc-subitem">
    <span>3.1 Inter-Process Communication (IPC) &bull; 3.2 Process Synchronization &bull; 3.3 Race Condition &bull; 3.4 Critical Section</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m3", 13)}</span>
  </div>
  <div class="toc-subitem">
    <span>3.5 Solutions &bull; 3.6 Peterson's &bull; 3.7 Dekker's &bull; 3.8 Bakery &bull; 3.9 Hardware Solutions (TSL/CAS) &bull; 3.10 Semaphores</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m3", 13)}</span>
  </div>
  <div class="toc-subitem">
    <span>3.11 Mutex vs Semaphore &bull; 3.12 Monitors &bull; 3.13 Priority Inversion &bull; 3.14 Classical IPC Problems &bull; 3.15 Quiz</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m3", 13)}</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">4. DEADLOCK</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m4", 20)}</span>
  </div>
  <div class="toc-subitem">
    <span>4.1 Introduction &bull; 4.2 Deadlock Handling &bull; 4.3 Deadlock Prevention &bull; 4.4 Banker's Algorithm &bull; 4.5 Detection &amp; Recovery</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m4", 20)}</span>
  </div>
  <div class="toc-subitem">
    <span>4.6 Starvation &amp; Livelock &bull; 4.7 Resource Allocation Graph &bull; 4.8 Deadlock-Free Condition &amp; Program &bull; 4.9 Quiz</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m4", 20)}</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">5. MULTITHREADING</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m5", 25)}</span>
  </div>
  <div class="toc-subitem">
    <span>5.1 Thread Concept &bull; 5.2 User-Level vs Kernel-Level &bull; 5.3 Process-Based vs Thread-Based &bull; 5.4 Models &bull; 5.5 Benefits &bull; 5.6 Quiz</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m5", 25)}</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">6. MEMORY MANAGEMENT</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m6", 29)}</span>
  </div>
  <div class="toc-subitem">
    <span>6.1 Memory Management in OS &bull; 6.2 Contiguous Allocation &bull; 6.3 Paging &bull; 6.4 TLB &bull; 6.5 Multi-Level Paging</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m6", 29)}</span>
  </div>
  <div class="toc-subitem">
    <span>6.6 Segmentation &bull; 6.7 Virtual Memory &amp; Demand Paging &bull; 6.8 Page Replacement (FIFO, OPT, LRU, Clock) &bull; 6.9 Thrashing &bull; 6.10 Quiz</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m6", 29)}</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">7. DISK MANAGEMENT</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m7", 36)}</span>
  </div>
  <div class="toc-subitem">
    <span>7.1 File Systems &bull; 7.2 Unix File System &bull; 7.3 Directory &amp; Path Name &bull; 7.4 Structures &bull; 7.5 Allocation &amp; Access Methods</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m7", 36)}</span>
  </div>
  <div class="toc-subitem">
    <span>7.6 Secondary Memory HDD &bull; 7.7 Disk Scheduling &bull; 7.8 SSTF Program &bull; 7.9 Spooling vs Buffering &bull; 7.10 Free Space &bull; 7.11 Quiz</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m7", 36)}</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">8. OPERATING SYSTEMS MASTER FORMULAS</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m8", 43)}</span>
  </div>

  <div class="toc-item">
    <span class="toc-item-title">9. TOP 25 HIGH-YIELD INTERVIEW QUESTIONS</span>
    <span class="toc-dots"></span>
    <span>{toc_pages.get("m9", 45)}</span>
  </div>
</div>
"""

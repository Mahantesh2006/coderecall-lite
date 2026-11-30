# Module 8: Operating Systems Master Formulas & Cheatsheet

def get_module_8():
    return """
<div class="page-divider"></div>
<div class="chapter-header" id="mod8">8. Operating Systems Master Formulas &amp; Cheatsheet</div>

<p>
This master reference synthesizes all mathematical formulas and quantitative relationships across operating systems for rapid revision:
</p>

<table>
  <thead>
    <tr>
      <th>System Domain</th>
      <th>Core Formula / Relationship</th>
      <th>Variable Definitions &amp; Practical Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>CPU Turnaround Time</strong></td>
      <td><code>TAT = CT &minus; AT</code></td>
      <td><code>CT</code>: Completion Time, <code>AT</code>: Arrival Time. Total time from job submission to finish.</td>
    </tr>
    <tr>
      <td><strong>CPU Waiting Time</strong></td>
      <td><code>WT = TAT &minus; BT</code></td>
      <td><code>BT</code>: CPU Burst Time. Time spent waiting in Ready Queue.</td>
    </tr>
    <tr>
      <td><strong>Response Time</strong></td>
      <td><code>RT = First CPU Time &minus; AT</code></td>
      <td>Time elapsed from arrival until first scheduled on CPU core.</td>
    </tr>
    <tr>
      <td><strong>Exponential Smoothing</strong></td>
      <td><code>&tau;<sub>n+1</sub> = &alpha; &times; t<sub>n</sub> + (1 &minus; &alpha;) &times; &tau;<sub>n</sub></code></td>
      <td>Burst prediction in SJF; <code>t<sub>n</sub></code>: actual burst, <code>0 &le; &alpha; &le; 1</code> weight.</td>
    </tr>
    <tr>
      <td><strong>Deadlock-Free Condition</strong></td>
      <td><code>m &ge; n &times; (k &minus; 1) + 1</code></td>
      <td><code>n</code>: processes, <code>m</code>: resources, <code>k</code>: max demand per process.</td>
    </tr>
    <tr>
      <td><strong>Amdahl's Law Speedup</strong></td>
      <td><code>S = 1 / ((1 &minus; P) + (P / N))</code></td>
      <td><code>P</code>: parallel fraction, <code>N</code>: processor cores. Theoretical scaling limit.</td>
    </tr>
    <tr>
      <td><strong>Paging Address Mapping</strong></td>
      <td><code>Physical Addr = f &times; Page_Size + d</code></td>
      <td><code>f</code>: physical frame number, <code>d</code>: page offset.</td>
    </tr>
    <tr>
      <td><strong>EMAT (TLB Hit &amp; Miss)</strong></td>
      <td><code>EMAT = h(t<sub>TLB</sub> + t<sub>m</sub>) + (1 &minus; h)(t<sub>TLB</sub> + 2t<sub>m</sub>)</code></td>
      <td><code>h</code>: TLB hit ratio, <code>t<sub>TLB</sub></code>: cache time, <code>t<sub>m</sub></code>: RAM access time.</td>
    </tr>
    <tr>
      <td><strong>Demand Paging EMAT</strong></td>
      <td><code>EMAT = (1 &minus; p) &times; t<sub>m</sub> + p &times; t<sub>fault</sub></code></td>
      <td><code>p</code>: page fault rate, <code>t<sub>fault</sub></code>: page fault service time (~8&ndash;10 ms).</td>
    </tr>
    <tr>
      <td><strong>Avg Rotational Latency</strong></td>
      <td><code>T<sub>rot</sub> = 0.5 &times; (60 / RPM) seconds</code></td>
      <td>Half-revolution time; at 7200 RPM, latency = 4.17 ms.</td>
    </tr>
    <tr>
      <td><strong>Total Disk Access Time</strong></td>
      <td><code>T<sub>access</sub> = Seek + Rotational + Transfer</code></td>
      <td>Seek time is the dominant mechanical bottleneck (3&ndash;9 ms).</td>
    </tr>
    <tr>
      <td><strong>UNIX Inode File Capacity</strong></td>
      <td><code>(12 + P + P<sup>2</sup> + P<sup>3</sup>) &times; Block_Size</code></td>
      <td><code>P</code>: pointers per index block = <code>Block_Size / Pointer_Size</code>.</td>
    </tr>
  </tbody>
</table>
"""

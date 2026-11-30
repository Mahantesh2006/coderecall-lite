import { StriverProblemData } from '../striverSolutionsLibrary';

export const GREEDY_ENHANCED_SOLUTIONS: Record<string, StriverProblemData> = {
  'assign-cookies': {
    step: 'Step 12.1',
    statement: 'Assume you are an awesome parent and want to give your children some cookies. Each child `i` has a greed factor `g[i]`, and each cookie `j` has a size `s[j]`. If `s[j] >= g[i]`, the child is content. Maximize the number of content children.',
    examples: [
      { input: 'g = [1,2,3], s = [1,1]', output: '1', explanation: 'Only child with greed 1 can be satisfied.' },
      { input: 'g = [1,2], s = [1,2,3]', output: '2' }
    ],
    constraints: ['1 <= g.length <= 3 * 10^4', '0 <= s.length <= 3 * 10^4'],
    optimalSolution: {
      title: 'Greedy Two Pointers with Sorting',
      intuition: 'Sort both children greed factors and cookie sizes in ascending order. Satisfy the least greedy child with the smallest sufficient cookie.',
      steps: [
        '1. Sort g and s.',
        '2. l = 0 (cookie index), r = 0 (child index).',
        '3. While l < s.size() and r < g.size(): if s[l] >= g[r]: r++. l++.',
        '4. Return r.'
      ],
      timeComplexity: 'O(N log N + M log M)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int findContentChildren(vector<int>& g, vector<int>& s) {
        sort(g.begin(), g.end());
        sort(s.begin(), s.end());
        int l = 0, r = 0;
        while (l < s.size() && r < g.size()) {
            if (s[l] >= g[r]) {
                r++;
            }
            l++;
        }
        return r;
    }
};`,
        java: `import java.util.Arrays;

class Solution {
    public int findContentChildren(int[] g, int[] s) {
        Arrays.sort(g);
        Arrays.sort(s);
        int l = 0, r = 0;
        while (l < s.length && r < g.length) {
            if (s[l] >= g[r]) {
                r++;
            }
            l++;
        }
        return r;
    }
}`,
        python: `class Solution:
    def findContentChildren(self, g: list[int], s: list[int]) -> int:
        g.sort()
        s.sort()
        l, r = 0, 0
        while l < len(s) and r < len(g):
            if s[l] >= g[r]:
                r += 1
            l += 1
        return r`,
        typescript: `function findContentChildren(g: number[], s: number[]): number {
    g.sort((a, b) => a - b);
    s.sort((a, b) => a - b);
    let l = 0, r = 0;
    while (l < s.length && r < g.length) {
        if (s[l] >= g[r]) {
            r++;
        }
        l++;
    }
    return r;
}`
      }
    }
  },

  'lemonade-change': {
    step: 'Step 12.1',
    statement: 'At a lemonade stand, each lemonade costs $5. Customers pay with $5, $10, or $20 bills. You must provide correct change to each customer in order. Return true if you can provide every customer with correct change.',
    examples: [
      { input: 'bills = [5,5,5,10,20]', output: 'true', explanation: 'Provide change with collected $5 and $10 bills.' },
      { input: 'bills = [5,5,10,10,20]', output: 'false' }
    ],
    constraints: ['1 <= bills.length <= 10^5', 'bills[i] is 5, 10, or 20'],
    optimalSolution: {
      title: 'Greedy Denomination Priority',
      intuition: 'Track counts of $5 and $10 bills. When receiving $20, prioritize giving one $10 bill and one $5 bill over three $5 bills, because $5 bills are more flexible for future transactions.',
      steps: [
        '1. five = 0, ten = 0.',
        '2. For each bill in bills:',
        '   a. If bill == 5: five++.',
        '   b. If bill == 10: if five == 0 return false; five--, ten++.',
        '   c. If bill == 20: if ten > 0 and five > 0: ten--, five--. Else if five >= 3: five -= 3. Else return false.',
        '3. Return true.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool lemonadeChange(vector<int>& bills) {
        int five = 0, ten = 0;
        for (int bill : bills) {
            if (bill == 5) {
                five++;
            } else if (bill == 10) {
                if (five == 0) return false;
                five--;
                ten++;
            } else { // bill == 20
                if (ten > 0 && five > 0) {
                    ten--;
                    five--;
                } else if (five >= 3) {
                    five -= 3;
                } else {
                    return false;
                }
            }
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean lemonadeChange(int[] bills) {
        int five = 0, ten = 0;
        for (int bill : bills) {
            if (bill == 5) {
                five++;
            } else if (bill == 10) {
                if (five == 0) return false;
                five--;
                ten++;
            } else {
                if (ten > 0 && five > 0) {
                    ten--;
                    five--;
                } else if (five >= 3) {
                    five -= 3;
                } else {
                    return false;
                }
            }
        }
        return true;
    }
}`,
        python: `class Solution:
    def lemonadeChange(self, bills: list[int]) -> bool:
        five, ten = 0, 0
        for bill in bills:
            if bill == 5:
                five += 1
            elif bill == 10:
                if five == 0: return False
                five -= 1
                ten += 1
            else:
                if ten > 0 and five > 0:
                    ten -= 1
                    five -= 1
                elif five >= 3:
                    five -= 3
                else:
                    return False
        return True`,
        typescript: `function lemonadeChange(bills: number[]): boolean {
    let five = 0, ten = 0;
    for (const bill of bills) {
        if (bill === 5) {
            five++;
        } else if (bill === 10) {
            if (five === 0) return false;
            five--;
            ten++;
        } else {
            if (ten > 0 && five > 0) {
                ten--;
                five--;
            } else if (five >= 3) {
                five -= 3;
            } else {
                return false;
            }
        }
    }
    return true;
}`
      }
    }
  },

  'n-meetings-in-one-room': {
    step: 'Step 12.2',
    statement: 'There is one meeting room in a firm. There are `N` meetings with start and end times. Find the maximum number of meetings that can be accommodated in the meeting room (only one meeting at a time).',
    examples: [
      { input: 'start = [1, 3, 0, 5, 8, 5], end = [2, 4, 6, 7, 9, 9], N = 6', output: '4', explanation: 'Meetings (1, 2), (3, 4), (5, 7), (8, 9) can be scheduled.' }
    ],
    constraints: ['1 <= N <= 10^5'],
    optimalSolution: {
      title: 'Greedy Interval Scheduling (Earliest End Time First)',
      intuition: 'Sorting meetings by end time frees up the room as early as possible for subsequent meetings.',
      steps: [
        '1. Store meetings as triplets (end, start, pos).',
        '2. Sort meetings by end time ascending.',
        '3. Pick first meeting. limit = first.end, count = 1.',
        '4. For each subsequent meeting: if start > limit: count++, limit = end.',
        '5. Return count.'
      ],
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `struct Meeting {
    int start, end, pos;
};

int maxMeetings(int start[], int end[], int n) {
    vector<Meeting> meet(n);
    for (int i = 0; i < n; i++) {
        meet[i] = {start[i], end[i], i + 1};
    }
    sort(meet.begin(), meet.end(), [](const Meeting& a, const Meeting& b) {
        if (a.end == b.end) return a.pos < b.pos;
        return a.end < b.end;
    });
    int count = 1;
    int limit = meet[0].end;
    for (int i = 1; i < n; i++) {
        if (meet[i].start > limit) {
            limit = meet[i].end;
            count++;
        }
    }
    return count;
}`,
        java: `import java.util.*;

class Meeting {
    int start, end, pos;
    Meeting(int start, int end, int pos) { this.start = start; this.end = end; this.pos = pos; }
}

public class Solution {
    public static int maxMeetings(int start[], int end[], int n) {
        List<Meeting> meet = new ArrayList<>();
        for (int i = 0; i < n; i++) meet.add(new Meeting(start[i], end[i], i + 1));
        meet.sort((a, b) -> a.end != b.end ? Integer.compare(a.end, b.end) : Integer.compare(a.pos, b.pos));
        int count = 1;
        int limit = meet.get(0).end;
        for (int i = 1; i < n; i++) {
            if (meet.get(i).start > limit) {
                limit = meet.get(i).end;
                count++;
            }
        }
        return count;
    }
}`,
        python: `def max_meetings(start: list[int], end: list[int], n: int) -> int:
    meetings = sorted(zip(end, start))
    count = 1
    limit = meetings[0][0]
    for e, s in meetings[1:]:
        if s > limit:
            limit = e
            count += 1
    return count`,
        typescript: `function maxMeetings(start: number[], end: number[], n: number): number {
    const meetings = start.map((s, i) => ({ start: s, end: end[i] }));
    meetings.sort((a, b) => a.end - b.end);
    let count = 1;
    let limit = meetings[0].end;
    for (let i = 1; i < n; i++) {
        if (meetings[i].start > limit) {
            limit = meetings[i].end;
            count++;
        }
    }
    return count;
}`
      }
    }
  }
};

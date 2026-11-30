'use client';

import React, { useState } from 'react';
import { X, Sparkles, PlusCircle } from 'lucide-react';
import { Difficulty } from '@/lib/types';

interface AddProblemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSuccess: () => void;
}

export const AddProblemModal: React.FC<AddProblemModalProps> = ({
  isOpen,
  onClose,
  onAddSuccess,
}) => {
  const [title, setTitle] = useState('');
  const [leetcodeId, setLeetcodeId] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('MEDIUM');
  const [pattern, setPattern] = useState('Two Pointers');
  const [summary, setSummary] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !leetcodeId) return;

    setIsSubmitting(true);
    try {
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const storedToken = typeof window !== 'undefined' ? localStorage.getItem('coderecall_github_token') : null;
      const storedRepo = typeof window !== 'undefined' ? localStorage.getItem('coderecall_github_repo') : null;

      const res = await fetch('/api/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          leetcodeId: parseInt(leetcodeId, 10),
          slug,
          difficulty,
          pattern,
          summary: summary || `Given an algorithmic problem statement for ${title}, analyze invariants and optimize computational complexity.`,
          examples: [
            { input: 'Sample Input 1', output: 'Sample Output 1' }
          ],
          intuition: `Converting a naive brute-force search into an optimal algorithm using ${pattern} to eliminate redundant computations.`,
          strategy: [
            `Identify the state boundaries and initialize invariant variables for ${pattern}.`,
            'Iterate through elements while evaluating constraint conditions.',
            'Return final result.'
          ],
          timeComplexity: '$O(N)$ linear time complexity.',
          spaceComplexity: '$O(1)$ constant auxiliary space.',
          solutionCode: {
            python: `# Python 3 solution for ${title}\ndef solve():\n    pass`,
            typescript: `// TypeScript solution for ${title}\nfunction solve(): void {\n}`
          },
          edgeCases: ['Empty collections', 'Boundary overflow limits'],
          githubToken: storedToken || undefined,
          githubRepo: storedRepo || undefined,
        })
      });

      if (res.ok) {
        onAddSuccess();
        onClose();
        setTitle('');
        setLeetcodeId('');
        setSummary('');
      }
    } catch (err) {
      console.error('Failed to add problem', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card max-w-lg w-full rounded-2xl p-6 relative border border-white/10 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
              <PlusCircle className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Sync LeetCode Problem</h3>
              <p className="text-xs text-gray-400">Add or auto-sync with LeetCode account</p>
            </div>
          </div>

          <button
            type="button"
            onClick={async () => {
              setIsSubmitting(true);
              try {
                const storedToken = typeof window !== 'undefined' ? localStorage.getItem('coderecall_github_token') : null;
                const storedRepo = typeof window !== 'undefined' ? localStorage.getItem('coderecall_github_repo') : null;
                const storedUsername = typeof window !== 'undefined' ? localStorage.getItem('coderecall_leetcode_username') : null;

                await fetch('/api/leetcode/sync', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    username: storedUsername || process.env.NEXT_PUBLIC_LEETCODE_USERNAME || 'Mahantesh2006',
                    limit: 100,
                    githubToken: storedToken || undefined,
                    githubRepo: storedRepo || undefined,
                  }),
                });
                onAddSuccess();
                onClose();
              } catch (e) {
                console.error(e);
              } finally {
                setIsSubmitting(false);
              }
            }}
            className="px-3 py-1.5 text-xs font-bold rounded-lg bg-purple-600/30 hover:bg-purple-600 text-purple-200 hover:text-white border border-purple-500/40 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sync Account</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <label className="block text-xs font-semibold text-gray-300 mb-1">LeetCode #</label>
              <input
                type="number"
                required
                placeholder="e.g. 1"
                value={leetcodeId}
                onChange={(e) => setLeetcodeId(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-gray-300 mb-1">Problem Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Two Sum"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
              >
                <option value="EASY">Easy</option>
                <option value="MEDIUM">Medium</option>
                <option value="HARD">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">DSA Pattern</label>
              <select
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
              >
                <option value="Two Pointers">Two Pointers</option>
                <option value="Sliding Window">Sliding Window</option>
                <option value="Hash Map">Hash Map</option>
                <option value="Binary Search">Binary Search</option>
                <option value="Dynamic Programming">Dynamic Programming</option>
                <option value="Trees & Graphs">Trees & Graphs</option>
                <option value="Data Structures">Data Structures</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Summary / Objective</label>
            <textarea
              rows={3}
              placeholder="Brief summary of input/output problem statement..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/30 transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Syncing...' : 'Add to Vault'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, User, Sparkles, Loader2, Lightbulb, Timer } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ProblemChatProps {
  problemId: string;
  problemTitle: string;
  difficulty?: string;
  language?: string;
  pattern?: string;
  topics?: string[];
  description?: string;
  constraints?: string[] | string;
  sourceCode?: string;
  className?: string;
  messagesMaxHeightClass?: string;
  suggestionChips?: string[];
}

const SUGGESTION_CHIPS = [
  'Explain my code step-by-step',
  'Why this data structure?',
  'How to optimize time/space?',
  'Walk me through edge cases',
];

const COOLDOWN_SECONDS = 15;

/** Lightweight inline Markdown renderer: **bold**, *italic*, `code`, code blocks */
function renderContent(content: string): React.ReactNode {
  const parts = content.split(/(```[\s\S]*?```)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('```')) {
      const lines = part.slice(3, -3).trim().split('\n');
      const lang = lines[0]?.match(/^[a-zA-Z0-9_+-]+$/) ? lines[0] : '';
      const code = lang ? lines.slice(1).join('\n') : lines.join('\n');
      return (
        <div key={idx} className="my-2.5 rounded-lg overflow-hidden border border-white/10 bg-slate-950 font-mono text-xs">
          {lang && (
            <div className="bg-white/5 px-3 py-1 text-[10px] uppercase font-bold tracking-wider text-purple-400 border-b border-white/5">
              {lang}
            </div>
          )}
          <pre className="p-3 text-purple-100 overflow-x-auto whitespace-pre-wrap"><code>{code}</code></pre>
        </div>
      );
    }

    // Inline: split by **bold**, *italic*, `code`
    const inlineParts = part.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return (
      <span key={idx} className="whitespace-pre-wrap">
        {inlineParts.map((tok, ti) => {
          if (tok.startsWith('**') && tok.endsWith('**'))
            return <strong key={ti} className="text-white font-semibold">{tok.slice(2, -2)}</strong>;
          if (tok.startsWith('*') && tok.endsWith('*'))
            return <em key={ti} className="text-slate-300">{tok.slice(1, -1)}</em>;
          if (tok.startsWith('`') && tok.endsWith('`'))
            return <code key={ti} className="bg-slate-800 text-cyan-300 px-1 rounded text-[11px] font-mono">{tok.slice(1, -1)}</code>;
          return <span key={ti}>{tok}</span>;
        })}
      </span>
    );
  });
}

export const ProblemChat: React.FC<ProblemChatProps> = ({
  problemId,
  problemTitle,
  difficulty = 'MEDIUM',
  language = 'cpp',
  pattern = 'Algorithm',
  topics = [],
  description = '',
  constraints = [],
  sourceCode = '',
  className = '',
  messagesMaxHeightClass = '',
  suggestionChips,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: `Hello! I'm your AI DSA Mentor. Ask me anything about **${problemTitle}** — intuition, approach walkthrough, complexity analysis, edge cases, or optimizations!`,
      timestamp: new Date(),
    },
  ]);

  // Reset conversation if problem changes
  useEffect(() => {
    setMessages([
      {
        id: `welcome-${problemId}-${Date.now()}`,
        role: 'assistant',
        content: `Hello! I'm your AI DSA Mentor. Ask me anything about **${problemTitle}** — intuition, approach walkthrough, complexity analysis, edge cases, or code doubts!`,
        timestamp: new Date(),
      },
    ]);
  }, [problemId, problemTitle]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0); // seconds remaining
  const cooldownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Cleanup cooldown timer on unmount
  useEffect(() => () => { if (cooldownRef.current) clearInterval(cooldownRef.current); }, []);

  const startCooldown = useCallback((seconds: number) => {
    setCooldown(seconds);
    if (cooldownRef.current) clearInterval(cooldownRef.current);
    cooldownRef.current = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(cooldownRef.current!);
          cooldownRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const handleSend = useCallback(async (customMessage?: string) => {
    const textToSend = (customMessage || input).trim();
    if (!textToSend || isLoading || cooldown > 0) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customMessage) setInput('');
    setIsLoading(true);

    try {
      const history = messages
        .filter((m) => !m.id.startsWith('welcome') && m.role !== undefined)
        .map((m) => ({ role: m.role, content: m.content }));

      const localGroqKey = typeof window !== 'undefined' ? localStorage.getItem('coderecall_groq_api_key') : null;
      const localGeminiKey = typeof window !== 'undefined' ? localStorage.getItem('coderecall_gemini_api_key') : null;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemId,
          userMessage: textToSend,
          conversationHistory: history,
          problemTitle,
          difficulty,
          pattern,
          topics,
          description,
          constraints,
          language,
          sourceCode,
          groqApiKey: localGroqKey?.trim() || undefined,
          apiKey: localGeminiKey?.trim() || undefined,
        }),
      });

      // Handle rate limit specifically
      if (res.status === 429 || (!res.ok && res.status === 429)) {
        const data = await res.json().catch(() => ({}));
        const wait = data.retryAfter ?? 10;
        startCooldown(wait);
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-429-${Date.now()}`,
            role: 'assistant',
            content: `⏳ ${data.error || `Rate limit reached. Retry in ${wait}s.`}`,
            timestamp: new Date(),
          },
        ]);
        return;
      }

      const data = await res.json();

      if (data.rateLimited) {
        const wait = data.retryAfter ?? 10;
        startCooldown(wait);
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-429-${Date.now()}`,
            role: 'assistant',
            content: `⏳ ${data.error || `Rate limit reached. Retry in ${wait}s.`}`,
            timestamp: new Date(),
          },
        ]);
        return;
      }

      if (data.success && data.text) {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: 'assistant',
            content: data.text,
            timestamp: new Date(),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-err-${Date.now()}`,
            role: 'assistant',
            content: `⚠️ ${data.error || 'Could not get a response. Please try again.'}`,
            timestamp: new Date(),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          role: 'assistant',
          content: '⚠️ Network error communicating with AI Mentor. Please try again.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, cooldown, messages, problemId, problemTitle, difficulty, language, sourceCode, startCooldown]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isBlocked = isLoading || cooldown > 0;

  const activeChips = suggestionChips && suggestionChips.length > 0 ? suggestionChips : SUGGESTION_CHIPS;

  return (
    <div className={`flex flex-col h-full bg-slate-950/40 rounded-xl border border-white/10 overflow-hidden ${className}`}>
      {/* Quick Suggestions */}
      <div className="p-3 bg-purple-950/20 border-b border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
        <span className="text-[11px] font-bold text-purple-300 uppercase tracking-wider shrink-0">Quick Prompts:</span>
        <div className="flex items-center gap-2">
          {activeChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip)}
              disabled={isBlocked}
              className="text-xs bg-purple-500/10 hover:bg-purple-500/20 text-purple-200 border border-purple-500/20 hover:border-purple-500/40 px-3 py-1 rounded-full whitespace-nowrap transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>{chip}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${messagesMaxHeightClass || 'min-h-[300px] max-h-[460px]'}`}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                msg.role === 'user'
                  ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-900 border-slate-800 text-purple-300'
              }`}
            >
              {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/20 font-sans'
                  : 'bg-slate-900/80 backdrop-blur-md border border-slate-800 text-gray-200 rounded-tl-none shadow-inner font-sans'
              }`}
            >
              {renderContent(msg.content)}
              <div className={`text-[10px] mt-1.5 opacity-60 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-slate-800 border border-purple-500/30 text-purple-300 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-slate-900 border border-white/10 rounded-2xl rounded-tl-none p-3.5 flex items-center gap-2 text-xs text-purple-300">
              <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
              <span>AI Mentor is analyzing...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="p-3 border-t border-white/10 bg-slate-950/60">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={cooldown > 0 ? `Rate limited — wait ${cooldown}s…` : 'Ask AI Tutor any question about your solution...'}
            disabled={isBlocked}
            className="w-full bg-slate-900/80 border border-white/10 rounded-xl pl-4 pr-14 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors disabled:opacity-60"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isBlocked}
            className={`absolute right-1.5 flex items-center gap-1.5 px-3 py-2 rounded-lg text-white font-semibold text-xs transition-all ${
              cooldown > 0
                ? 'bg-amber-600/80 cursor-not-allowed'
                : isLoading
                ? 'bg-purple-700/60 cursor-wait'
                : 'bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-gray-600'
            }`}
          >
            {cooldown > 0 ? (
              <>
                <Timer className="w-3.5 h-3.5" />
                <span>{cooldown}s</span>
              </>
            ) : isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
        <div className="flex items-center justify-between text-[10px] text-gray-500 mt-1.5 px-1">
          <span>Press <kbd className="bg-white/10 px-1 py-0.5 rounded text-gray-400">Enter</kbd> to send</span>
          <span>Powered by Google Gemini Flash</span>
        </div>
      </div>
    </div>
  );
};

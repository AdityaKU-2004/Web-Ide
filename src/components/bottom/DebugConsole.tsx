import React, { useState } from 'react';
import { Bug, Send } from 'lucide-react';

export const DebugConsole: React.FC = () => {
  const [expressions, setExpressions] = useState<
    { query: string; result: string }[]
  >([
    { query: 'DEFAULT_CITY', result: "'San Francisco'" },
    { query: 'calculate_humidity_index(22.4, 62)', result: "'Optimal / Comfortable'" },
  ]);
  const [inputQuery, setInputQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    let evalResult = '<evaluated>';
    if (inputQuery.includes('+') || inputQuery.includes('*') || inputQuery.includes('/')) {
      try {
        evalResult = String(eval(inputQuery));
      } catch {
        evalResult = "<evaluated object>";
      }
    } else {
      evalResult = `'Value of ${inputQuery}'`;
    }

    setExpressions((prev) => [...prev, { query: inputQuery, result: evalResult }]);
    setInputQuery('');
  };

  return (
    <div className="flex flex-col h-full font-mono text-xs select-text">
      <div className="flex items-center gap-2 px-3 py-1 border-b border-white/5 bg-black/20 text-[10px] text-muted-foreground select-none">
        <Bug size={13} className="text-amber-400" />
        <span>Debug Expression Evaluator</span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-black/40">
        {expressions.map((exp, idx) => (
          <div key={idx} className="p-2 rounded bg-white/5 border border-white/5 font-mono">
            <div className="text-sky-300 font-bold">&gt;&gt;&gt; {exp.query}</div>
            <div className="text-emerald-300 pl-4">{exp.result}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 p-2 bg-black/60 border-t border-white/5">
        <span className="text-amber-400 font-bold">&gt;&gt;&gt;&nbsp;</span>
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Evaluate Python expression (e.g. weather['temp_c'] * 1.8 + 32)..."
          className="flex-1 bg-transparent text-xs text-white focus:outline-none font-mono"
        />
        <button type="submit" className="p-1 text-sky-400 hover:text-white">
          <Send size={14} />
        </button>
      </form>
    </div>
  );
};

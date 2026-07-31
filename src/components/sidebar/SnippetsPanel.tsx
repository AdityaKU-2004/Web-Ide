import React, { useState } from 'react';
import { Code2, Plus, Copy, Check, Sparkles } from 'lucide-react';
import { MOCK_SNIPPETS } from '../../data/mockData';
import { useIDEStore } from '../../store/useIDEStore';
import { CodeSnippet } from '../../types';

export const SnippetsPanel: React.FC = () => {
  const { files, activeFileId, updateFileContent, addToast } = useIDEStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['all', 'control_flow', 'functions', 'classes', 'data_structures', 'utilities'];

  const filteredSnippets = selectedCategory === 'all'
    ? MOCK_SNIPPETS
    : MOCK_SNIPPETS.filter((s) => s.category === selectedCategory);

  const activeFile = files.find((f) => f.id === activeFileId);

  const handleInsertSnippet = (snippet: CodeSnippet) => {
    if (!activeFile) {
      addToast({
        type: 'warning',
        title: 'No File Selected',
        message: 'Open a file to insert the code snippet',
      });
      return;
    }

    const currentContent = activeFile.content || '';
    const newContent = currentContent + '\n\n' + snippet.code;
    updateFileContent(activeFile.id, newContent);

    addToast({
      type: 'success',
      title: 'Snippet Inserted',
      message: `Added '${snippet.title}' to ${activeFile.name}`,
    });
  };

  const handleCopy = (snippet: CodeSnippet) => {
    navigator.clipboard.writeText(snippet.code);
    setCopiedId(snippet.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="flex flex-col h-full text-xs p-3 select-none">
      <div className="flex items-center justify-between mb-2">
        <div className="uppercase tracking-wider text-[10px] font-bold text-muted-foreground flex items-center gap-1.5">
          <Sparkles size={13} className="text-amber-400" />
          <span>Python Snippets</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex gap-1 overflow-x-auto pb-2 mb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-2 py-0.5 rounded-full text-[10px] whitespace-nowrap capitalize transition-colors ${
              selectedCategory === cat
                ? 'bg-sky-500 text-white font-semibold'
                : 'bg-white/5 text-muted-foreground hover:bg-white/10'
            }`}
          >
            {cat.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Snippets List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {filteredSnippets.map((snip) => (
          <div
            key={snip.id}
            className="p-2.5 rounded-lg border border-white/10 bg-white/5 hover:border-sky-500/30 transition-all"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-sky-300">{snip.title}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleCopy(snip)}
                  className="p-1 rounded hover:bg-white/10 text-muted-foreground hover:text-white"
                  title="Copy to clipboard"
                >
                  {copiedId === snip.id ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                </button>
                <button
                  onClick={() => handleInsertSnippet(snip)}
                  className="p-1 rounded bg-sky-600 hover:bg-sky-500 text-white transition-colors flex items-center gap-1 text-[10px]"
                  title="Insert into active file"
                >
                  <Plus size={12} />
                  <span>Insert</span>
                </button>
              </div>
            </div>

            <p className="text-[10px] text-muted-foreground mb-2">{snip.description}</p>

            <pre className="p-2 rounded bg-black/40 text-[10px] font-mono text-emerald-300 overflow-x-auto border border-white/5 max-h-28">
              <code>{snip.code.trim()}</code>
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};

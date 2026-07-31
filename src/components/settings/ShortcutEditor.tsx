import React, { useState } from 'react';
import { Search, RotateCcw, Keyboard } from 'lucide-react';

interface ShortcutItem {
  id: string;
  command: string;
  category: string;
  keyCombo: string;
}

const DEFAULT_SHORTCUTS: ShortcutItem[] = [
  { id: '1', command: 'Command Palette', category: 'General', keyCombo: 'Ctrl+Shift+P' },
  { id: '2', command: 'Run Python Script', category: 'Execution', keyCombo: 'Ctrl+Enter' },
  { id: '3', command: 'Debug Python Script', category: 'Execution', keyCombo: 'F5' },
  { id: '4', command: 'Save Active File', category: 'File', keyCombo: 'Ctrl+S' },
  { id: '5', command: 'Save All Files', category: 'File', keyCombo: 'Ctrl+K S' },
  { id: '6', command: 'Toggle Left Sidebar', category: 'View', keyCombo: 'Ctrl+B' },
  { id: '7', command: 'Toggle Bottom Panel', category: 'View', keyCombo: 'Ctrl+J' },
  { id: '8', command: 'Open Settings', category: 'General', keyCombo: 'Ctrl+,' },
  { id: '9', command: 'New File', category: 'File', keyCombo: 'Ctrl+N' },
  { id: '10', command: 'Close Active Tab', category: 'Editor', keyCombo: 'Ctrl+W' },
  { id: '11', command: 'Format Document', category: 'Editor', keyCombo: 'Shift+Alt+F' },
  { id: '12', command: 'Clear Terminal', category: 'Terminal', keyCombo: 'Ctrl+L' },
];

export const ShortcutEditor: React.FC = () => {
  const [query, setQuery] = useState('');
  const [shortcuts, setShortcuts] = useState<ShortcutItem[]>(DEFAULT_SHORTCUTS);
  const [editingId, setEditingId] = useState<string | null>(null);

  const filtered = shortcuts.filter(
    (s) =>
      s.command.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase()) ||
      s.keyCombo.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search keybindings..."
            className="w-full bg-slate-800 text-xs text-slate-100 pl-9 pr-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-sky-500"
          />
        </div>
        <button
          onClick={() => setShortcuts(DEFAULT_SHORTCUTS)}
          className="flex items-center space-x-1.5 px-3 py-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors"
          title="Restore default keybindings"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <div className="space-y-1.5 max-h-[320px] overflow-y-auto pr-1">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/80 text-xs"
          >
            <div>
              <div className="font-semibold text-slate-200">{item.command}</div>
              <div className="text-[10px] text-slate-400 font-mono">{item.category}</div>
            </div>

            <div className="flex items-center space-x-2">
              <kbd className="px-2 py-1 text-[11px] font-mono rounded bg-slate-900 text-sky-300 border border-slate-700 shadow-inner">
                {item.keyCombo}
              </kbd>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

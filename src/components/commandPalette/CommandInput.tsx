import React from 'react';
import { Search, X } from 'lucide-react';

interface CommandInputProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export const CommandInput: React.FC<CommandInputProps> = ({
  value,
  onChange,
  onKeyDown,
  inputRef,
}) => {
  return (
    <div className="relative flex items-center px-4 py-3 border-b border-white/10 bg-slate-900/50">
      <Search className="w-5 h-5 text-sky-400 mr-3 shrink-0" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Type a command or search workspace..."
        className="w-full bg-transparent text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-0 border-none font-medium"
        autoFocus
        spellCheck={false}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-md transition-colors"
          title="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

import React from 'react';
import { Search as SearchIcon, X } from 'lucide-react';

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
  matchCount?: number;
}

export const Search: React.FC<SearchProps> = ({ value, onChange, matchCount }) => {
  return (
    <div className="relative flex items-center px-3 py-2 bg-slate-900/80 border-b border-slate-700/80">
      <SearchIcon className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search settings (e.g., font, theme, tab, wrap)..."
        className="w-full bg-transparent text-xs text-slate-100 placeholder-slate-400 focus:outline-none border-none font-medium"
      />
      {value && (
        <div className="flex items-center space-x-2">
          {matchCount !== undefined && (
            <span className="text-[10px] text-sky-400 font-mono bg-sky-500/10 px-1.5 py-0.5 rounded">
              {matchCount} matches
            </span>
          )}
          <button
            onClick={() => onChange('')}
            className="p-1 hover:bg-slate-800 text-slate-400 rounded transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

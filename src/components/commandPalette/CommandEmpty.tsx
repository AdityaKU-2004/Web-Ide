import React from 'react';
import { SearchX } from 'lucide-react';

interface CommandEmptyProps {
  searchQuery: string;
}

export const CommandEmpty: React.FC<CommandEmptyProps> = ({ searchQuery }) => {
  return (
    <div className="py-12 px-4 text-center">
      <SearchX className="w-10 h-10 text-slate-600 mx-auto mb-3" />
      <p className="text-slate-300 font-medium text-sm">
        No commands matching <span className="text-sky-400 font-semibold">"{searchQuery}"</span>
      </p>
      <p className="text-slate-500 text-xs mt-1">
        Try checking for typos or searching for general keywords like "File", "Run", or "Theme"
      </p>
    </div>
  );
};

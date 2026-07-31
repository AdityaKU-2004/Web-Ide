import React from 'react';
import { CornerDownLeft, ArrowUpDown } from 'lucide-react';

export const CommandFooter: React.FC = () => {
  return (
    <div className="flex items-center justify-between px-4 py-2 border-t border-white/10 bg-slate-900/80 text-[11px] text-slate-400 font-mono">
      <div className="flex items-center space-x-4">
        <span className="flex items-center space-x-1">
          <kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
            <ArrowUpDown className="w-3 h-3 inline" />
          </kbd>
          <span>Navigate</span>
        </span>
        <span className="flex items-center space-x-1">
          <kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
            <CornerDownLeft className="w-3 h-3 inline" />
          </kbd>
          <span>Select</span>
        </span>
        <span className="flex items-center space-x-1">
          <kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
            Esc
          </kbd>
          <span>Close</span>
        </span>
      </div>
      <div className="text-slate-500">PyLite Command Service</div>
    </div>
  );
};

import React from 'react';
import { Trash2, Copy, Maximize2, Minimize2 } from 'lucide-react';

interface TerminalToolbarProps {
  onClear: () => void;
  onCopyAll: () => void;
}

export const TerminalToolbar: React.FC<TerminalToolbarProps> = ({ onClear, onCopyAll }) => {
  return (
    <div className="flex items-center gap-1.5 text-[#858585]">
      <button
        onClick={onCopyAll}
        className="p-1 hover:bg-[#333333] hover:text-white rounded transition-colors"
        title="Copy Terminal Logs"
      >
        <Copy size={13} />
      </button>
      <button
        onClick={onClear}
        className="p-1 hover:bg-[#333333] hover:text-white rounded transition-colors"
        title="Clear Terminal (Ctrl+L)"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
};

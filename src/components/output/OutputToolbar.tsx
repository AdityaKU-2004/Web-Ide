import React from 'react';
import { Play, Square, Trash2 } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

interface OutputToolbarProps {
  onClear: () => void;
}

export const OutputToolbar: React.FC<OutputToolbarProps> = ({ onClear }) => {
  const { isExecuting, runCurrentFile, stopExecution } = useIDEStore();

  return (
    <div className="flex items-center justify-between px-3 py-1.5 bg-[#252526] border-b border-[#333333] shrink-0 text-xs">
      <div className="flex items-center gap-2 font-semibold text-[#858585]">
        <span>Python Output Console</span>
        {isExecuting && (
          <span className="flex items-center gap-1.5 text-[#89D185] font-mono text-[11px] animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-[#89D185]" />
            Running...
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {isExecuting ? (
          <button
            onClick={stopExecution}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#F44747]/20 text-[#F44747] hover:bg-[#F44747]/30 transition-colors text-[11px] font-medium"
          >
            <Square size={12} fill="currentColor" />
            <span>Stop</span>
          </button>
        ) : (
          <button
            onClick={runCurrentFile}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#89D185]/20 text-[#89D185] hover:bg-[#89D185]/30 transition-colors text-[11px] font-medium"
          >
            <Play size={12} fill="currentColor" />
            <span>Run</span>
          </button>
        )}
        <button
          onClick={onClear}
          className="p-1 text-[#858585] hover:text-white hover:bg-[#333333] rounded transition-colors"
          title="Clear Output Console"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
};

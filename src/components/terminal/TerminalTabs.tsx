import React from 'react';
import { Terminal, Plus, X } from 'lucide-react';

interface TerminalTabsProps {
  terminals: { id: string; name: string }[];
  activeTerminalId: string;
  onSelectTerminal: (id: string) => void;
  onNewTerminal: () => void;
  onCloseTerminal: (id: string) => void;
}

export const TerminalTabs: React.FC<TerminalTabsProps> = ({
  terminals,
  activeTerminalId,
  onSelectTerminal,
  onNewTerminal,
  onCloseTerminal,
}) => {
  return (
    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
      {terminals.map((t) => {
        const isActive = t.id === activeTerminalId;
        return (
          <div
            key={t.id}
            onClick={() => onSelectTerminal(t.id)}
            className={`group flex items-center gap-2 px-3 py-1 text-xs cursor-pointer rounded-t border-t border-x border-[#333333] transition-colors ${
              isActive
                ? 'bg-[#1E1E1E] text-white font-medium border-t-[#007ACC]'
                : 'bg-[#252526] text-[#858585] hover:text-[#D4D4D4]'
            }`}
          >
            <Terminal size={12} className={isActive ? 'text-[#007ACC]' : ''} />
            <span>{t.name}</span>
            {terminals.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTerminal(t.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-[#333333] text-[#858585] hover:text-white"
              >
                <X size={11} />
              </button>
            )}
          </div>
        );
      })}
      <button
        onClick={onNewTerminal}
        className="p-1 text-[#858585] hover:text-white hover:bg-[#333333] rounded transition-colors"
        title="New Terminal"
      >
        <Plus size={13} />
      </button>
    </div>
  );
};

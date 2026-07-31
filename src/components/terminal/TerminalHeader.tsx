import React from 'react';
import { TerminalTabs } from './TerminalTabs';
import { TerminalToolbar } from './TerminalToolbar';

interface TerminalHeaderProps {
  terminals: { id: string; name: string }[];
  activeTerminalId: string;
  onSelectTerminal: (id: string) => void;
  onNewTerminal: () => void;
  onCloseTerminal: (id: string) => void;
  onClear: () => void;
  onCopyAll: () => void;
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = (props) => {
  return (
    <div className="flex items-center justify-between px-3 py-1 bg-[#252526] border-b border-[#333333] shrink-0">
      <TerminalTabs
        terminals={props.terminals}
        activeTerminalId={props.activeTerminalId}
        onSelectTerminal={props.onSelectTerminal}
        onNewTerminal={props.onNewTerminal}
        onCloseTerminal={props.onCloseTerminal}
      />
      <TerminalToolbar onClear={props.onClear} onCopyAll={props.onCopyAll} />
    </div>
  );
};

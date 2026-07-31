import React from 'react';
import * as Icons from 'lucide-react';
import { CommandItem as CommandItemType } from '../../types';
import { useCommandStore } from '../../store/useCommandStore';
import { Pin } from 'lucide-react';

interface CommandItemProps {
  command: CommandItemType;
  isSelected: boolean;
  matchedIndices?: number[];
  onSelect: () => void;
  onHover: () => void;
}

export const CommandItem: React.FC<CommandItemProps> = ({
  command,
  isSelected,
  matchedIndices = [],
  onSelect,
  onHover,
}) => {
  const { pinnedCommandIds, togglePinCommand } = useCommandStore();
  const isPinned = pinnedCommandIds.includes(command.id);

  // Dynamic Lucide Icon mapping
  const lucideMap = Icons as unknown as Record<string, React.ElementType>;
  const IconComponent = command.icon && lucideMap[command.icon]
    ? lucideMap[command.icon]
    : Icons.Terminal;

  // Render title with highlighted search matches
  const renderTitle = () => {
    if (!matchedIndices || matchedIndices.length === 0) {
      return command.title;
    }

    const indexSet = new Set(matchedIndices);
    return command.title.split('').map((char, idx) => {
      if (indexSet.has(idx)) {
        return (
          <span key={idx} className="text-sky-400 font-bold bg-sky-500/20 rounded-[2px] px-[1px]">
            {char}
          </span>
        );
      }
      return <span key={idx}>{char}</span>;
    });
  };

  return (
    <div
      onClick={onSelect}
      onMouseEnter={onHover}
      className={`group flex items-center justify-between px-3.5 py-2.5 my-0.5 rounded-lg cursor-pointer text-xs transition-all duration-150 ${
        isSelected
          ? 'bg-sky-600/30 text-white border border-sky-500/40 shadow-sm'
          : 'text-slate-300 hover:bg-slate-800/60 border border-transparent'
      }`}
    >
      <div className="flex items-center space-x-3 truncate mr-2">
        <IconComponent
          className={`w-4 h-4 shrink-0 ${
            isSelected ? 'text-sky-400' : 'text-slate-400 group-hover:text-slate-200'
          }`}
        />
        <span className="truncate font-medium">{renderTitle()}</span>
        <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-400 border border-slate-700/50 uppercase tracking-wider shrink-0">
          {command.category}
        </span>
      </div>

      <div className="flex items-center space-x-2 shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePinCommand(command.id);
          }}
          className={`p-1 rounded hover:bg-slate-700/60 transition-opacity ${
            isPinned
              ? 'text-amber-400 opacity-100'
              : 'text-slate-500 opacity-0 group-hover:opacity-100'
          }`}
          title={isPinned ? 'Unpin command' : 'Pin command'}
        >
          <Pin className="w-3.5 h-3.5" />
        </button>

        {command.shortcut && (
          <div className="flex items-center space-x-1">
            {command.shortcut.split(' ').map((part, pIdx) => (
              <span key={pIdx} className="flex items-center space-x-1">
                {part.split('+').map((key, kIdx) => (
                  <kbd
                    key={kIdx}
                    className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-slate-300 border border-slate-700 shadow-inner"
                  >
                    {key}
                  </kbd>
                ))}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

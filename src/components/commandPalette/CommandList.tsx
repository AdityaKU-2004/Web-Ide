import React from 'react';
import { CommandItem as CommandItemType } from '../../types';
import { CommandItem } from './CommandItem';
import { CommandGroup } from './CommandGroup';
import { RecentCommands } from './RecentCommands';
import { CommandEmpty } from './CommandEmpty';

interface MatchedCommand {
  command: CommandItemType;
  matchedIndices: number[];
  score: number;
}

interface CommandListProps {
  searchQuery: string;
  matchedCommands: MatchedCommand[];
  pinnedCommands: CommandItemType[];
  recentCommands: CommandItemType[];
  selectedIndex: number;
  onSelectCommand: (cmd: CommandItemType) => void;
  onHoverIndex: (index: number) => void;
  listRef: React.RefObject<HTMLDivElement | null>;
}

export const CommandList: React.FC<CommandListProps> = ({
  searchQuery,
  matchedCommands,
  pinnedCommands,
  recentCommands,
  selectedIndex,
  onSelectCommand,
  onHoverIndex,
  listRef,
}) => {
  if (!searchQuery.trim()) {
    if (pinnedCommands.length === 0 && recentCommands.length === 0) {
      return (
        <div className="py-8 text-center text-slate-400 text-xs font-mono">
          Type to search available IDE commands...
        </div>
      );
    }

    return (
      <div ref={listRef} className="max-h-[380px] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-700">
        <RecentCommands
          pinnedCommands={pinnedCommands}
          recentCommands={recentCommands}
          selectedIndex={selectedIndex}
          onSelectCommand={onSelectCommand}
          onHoverIndex={onHoverIndex}
        />
      </div>
    );
  }

  if (matchedCommands.length === 0) {
    return <CommandEmpty searchQuery={searchQuery} />;
  }

  // Group matched commands by category
  const groups: Record<string, MatchedCommand[]> = {};
  matchedCommands.forEach((item) => {
    const cat = item.command.category || 'General';
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(item);
  });

  let globalIndex = 0;

  return (
    <div ref={listRef} className="max-h-[380px] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-700">
      {Object.entries(groups).map(([category, items]) => (
        <CommandGroup key={category} title={category}>
          {items.map((item) => {
            const currentIndex = globalIndex++;
            return (
              <CommandItem
                key={item.command.id}
                command={item.command}
                matchedIndices={item.matchedIndices}
                isSelected={selectedIndex === currentIndex}
                onSelect={() => onSelectCommand(item.command)}
                onHover={() => onHoverIndex(currentIndex)}
              />
            );
          })}
        </CommandGroup>
      ))}
    </div>
  );
};

import React from 'react';
import { CommandItem as CommandItemType } from '../../types';
import { CommandItem } from './CommandItem';
import { CommandGroup } from './CommandGroup';

interface RecentCommandsProps {
  pinnedCommands: CommandItemType[];
  recentCommands: CommandItemType[];
  selectedIndex: number;
  onSelectCommand: (cmd: CommandItemType) => void;
  onHoverIndex: (index: number) => void;
}

export const RecentCommands: React.FC<RecentCommandsProps> = ({
  pinnedCommands,
  recentCommands,
  selectedIndex,
  onSelectCommand,
  onHoverIndex,
}) => {
  let globalCounter = 0;

  return (
    <div className="space-y-4">
      {pinnedCommands.length > 0 && (
        <CommandGroup title="Pinned Commands">
          {pinnedCommands.map((cmd) => {
            const itemIdx = globalCounter++;
            return (
              <CommandItem
                key={`pinned-${cmd.id}`}
                command={cmd}
                isSelected={selectedIndex === itemIdx}
                onSelect={() => onSelectCommand(cmd)}
                onHover={() => onHoverIndex(itemIdx)}
              />
            );
          })}
        </CommandGroup>
      )}

      {recentCommands.length > 0 && (
        <CommandGroup title="Recently Used">
          {recentCommands.map((cmd) => {
            const itemIdx = globalCounter++;
            return (
              <CommandItem
                key={`recent-${cmd.id}`}
                command={cmd}
                isSelected={selectedIndex === itemIdx}
                onSelect={() => onSelectCommand(cmd)}
                onHover={() => onHoverIndex(itemIdx)}
              />
            );
          })}
        </CommandGroup>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Prompt } from './Prompt';

interface CommandInputProps {
  onSubmit: (command: string) => void;
  onKeyDownHistory?: (direction: 'up' | 'down') => string | null;
}

export const CommandInput: React.FC<CommandInputProps> = ({ onSubmit, onKeyDownHistory }) => {
  const [value, setValue] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value);
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = onKeyDownHistory?.('up');
      if (prev !== null && prev !== undefined) setValue(prev);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = onKeyDownHistory?.('down');
      if (next !== null && next !== undefined) setValue(next);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="flex items-center mt-2">
      <Prompt />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type python command or 'help'..."
        className="flex-1 bg-transparent text-xs text-[#DCDCAA] focus:outline-none font-mono"
        autoFocus
      />
    </form>
  );
};

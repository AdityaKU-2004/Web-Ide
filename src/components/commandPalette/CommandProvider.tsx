import React, { useEffect } from 'react';
import { useIDEStore } from '../../store/useIDEStore';
import { CommandPalette } from './CommandPalette';

interface CommandProviderProps {
  children: React.ReactNode;
}

export const CommandProvider: React.FC<CommandProviderProps> = ({ children }) => {
  const { setCommandPaletteOpen, commandPaletteOpen } = useIDEStore();

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Shift+P or Cmd+Shift+P or F1
      if (
        (e.key === 'F1') ||
        ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'P' || e.key === 'p'))
      ) {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [setCommandPaletteOpen, commandPaletteOpen]);

  return (
    <>
      {children}
      <CommandPalette />
    </>
  );
};

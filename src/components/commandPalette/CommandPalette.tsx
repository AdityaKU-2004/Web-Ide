import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIDEStore } from '../../store/useIDEStore';
import { useCommandStore } from '../../store/useCommandStore';
import { commandService } from '../../services/commandService';
import { fuzzyMatch } from '../../utils/fuzzySearch';
import { CommandItem as CommandItemType } from '../../types';
import { CommandInput } from './CommandInput';
import { CommandList } from './CommandList';
import { CommandFooter } from './CommandFooter';

export const CommandPalette: React.FC = () => {
  const { commandPaletteOpen, setCommandPaletteOpen } = useIDEStore();
  const {
    recentCommandIds,
    pinnedCommandIds,
    addRecentCommand,
    selectedIndex,
    setSelectedIndex,
  } = useCommandStore();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const allCommands = useMemo(() => commandService.getAllCommands(), []);

  // Filter & match commands
  const matchedCommands = useMemo(() => {
    if (!query.trim()) return [];

    const results: { command: CommandItemType; matchedIndices: number[]; score: number }[] = [];

    allCommands.forEach((cmd) => {
      const matchTitle = fuzzyMatch(query, cmd.title);
      const matchCategory = fuzzyMatch(query, cmd.category);

      if (matchTitle) {
        results.push({
          command: cmd,
          matchedIndices: matchTitle.matchedIndices,
          score: matchTitle.score + 10,
        });
      } else if (matchCategory) {
        results.push({
          command: cmd,
          matchedIndices: [],
          score: matchCategory.score,
        });
      }
    });

    return results.sort((a, b) => b.score - a.score);
  }, [query, allCommands]);

  // Pinned and recent items for empty query
  const pinnedCommands = useMemo(() => {
    return pinnedCommandIds
      .map((id) => allCommands.find((c) => c.id === id))
      .filter((c): c is CommandItemType => Boolean(c));
  }, [pinnedCommandIds, allCommands]);

  const recentCommands = useMemo(() => {
    return recentCommandIds
      .filter((id) => !pinnedCommandIds.includes(id))
      .map((id) => allCommands.find((c) => c.id === id))
      .filter((c): c is CommandItemType => Boolean(c));
  }, [recentCommandIds, pinnedCommandIds, allCommands]);

  const totalNavigableCount = useMemo(() => {
    if (query.trim()) {
      return matchedCommands.length;
    }
    return pinnedCommands.length + recentCommands.length;
  }, [query, matchedCommands, pinnedCommands, recentCommands]);

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query, setSelectedIndex]);

  // Auto focus input when opened
  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen, setSelectedIndex]);

  // Execute selected command
  const handleExecute = (command: CommandItemType) => {
    addRecentCommand(command.id);
    setCommandPaletteOpen(false);
    setTimeout(() => {
      command.action();
    }, 50);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (totalNavigableCount > 0 ? (prev + 1) % totalNavigableCount : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        totalNavigableCount > 0 ? (prev - 1 + totalNavigableCount) % totalNavigableCount : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (query.trim() && matchedCommands[selectedIndex]) {
        handleExecute(matchedCommands[selectedIndex].command);
      } else if (!query.trim()) {
        const combined = [...pinnedCommands, ...recentCommands];
        if (combined[selectedIndex]) {
          handleExecute(combined[selectedIndex]);
        }
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setCommandPaletteOpen(false);
    }
  };

  if (!commandPaletteOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandPaletteOpen(false)}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        />

        {/* Command Palette Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="relative w-full max-w-xl bg-slate-900/95 border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl z-10"
        >
          <CommandInput
            value={query}
            onChange={setQuery}
            onKeyDown={handleKeyDown}
            inputRef={inputRef}
          />

          <CommandList
            searchQuery={query}
            matchedCommands={matchedCommands}
            pinnedCommands={pinnedCommands}
            recentCommands={recentCommands}
            selectedIndex={selectedIndex}
            onSelectCommand={handleExecute}
            onHoverIndex={setSelectedIndex}
            listRef={listRef}
          />

          <CommandFooter />
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

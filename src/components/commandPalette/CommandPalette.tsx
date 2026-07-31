import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Command,
  Play,
  Bug,
  Settings,
  FilePlus,
  FolderPlus,
  Moon,
  RotateCcw,
  Terminal,
  Download,
  Info,
  Trash2,
  Edit2,
  Code2,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { CommandItem, ThemeId } from '../../types';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    theme: themeId,
    setTheme,
    runCurrentFile,
    debugCurrentFile,
    setSettingsDialogOpen,
    setAboutDialogOpen,
    setCreateFileDialog,
    resetToDemoProject,
    clearTerminal,
    settings,
    updateSettings,
    addToast,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commandList: CommandItem[] = [
    {
      id: 'cmd-run',
      title: 'Run File',
      category: 'Execution',
      shortcut: 'Ctrl+Enter',
      icon: 'play',
      action: () => runCurrentFile(),
    },
    {
      id: 'cmd-debug',
      title: 'Debug File',
      category: 'Execution',
      icon: 'bug',
      action: () => debugCurrentFile(),
    },
    {
      id: 'cmd-new-file',
      title: 'Create File',
      category: 'Workspace',
      shortcut: 'Ctrl+N',
      icon: 'file-plus',
      action: () => setCreateFileDialog({ isOpen: true, type: 'file' }),
    },
    {
      id: 'cmd-new-folder',
      title: 'Create Folder',
      category: 'Workspace',
      icon: 'folder-plus',
      action: () => setCreateFileDialog({ isOpen: true, type: 'folder' }),
    },
    {
      id: 'cmd-settings',
      title: 'Open Settings',
      category: 'Preferences',
      shortcut: 'Ctrl+,',
      icon: 'settings',
      action: () => setSettingsDialogOpen(true),
    },
    {
      id: 'cmd-toggle-minimap',
      title: 'Toggle Minimap',
      category: 'Editor',
      action: () => updateSettings({ minimap: !settings.minimap }),
    },
    {
      id: 'cmd-toggle-wrap',
      title: 'Toggle Word Wrap',
      category: 'Editor',
      action: () => updateSettings({ wordWrap: settings.wordWrap === 'on' ? 'off' : 'on' }),
    },
    {
      id: 'cmd-theme-vs-dark',
      title: 'Theme: VS Dark',
      category: 'Themes',
      action: () => setTheme('vs-dark'),
    },
    {
      id: 'cmd-theme-github',
      title: 'Theme: GitHub Dark',
      category: 'Themes',
      action: () => setTheme('github-dark'),
    },
    {
      id: 'cmd-theme-dracula',
      title: 'Theme: Dracula',
      category: 'Themes',
      action: () => setTheme('dracula'),
    },
    {
      id: 'cmd-theme-nord',
      title: 'Theme: Nord Frost',
      category: 'Themes',
      action: () => setTheme('nord'),
    },
    {
      id: 'cmd-theme-cyber',
      title: 'Theme: Cyber Blue',
      category: 'Themes',
      action: () => setTheme('cyber-blue'),
    },
    {
      id: 'cmd-theme-glass',
      title: 'Theme: Glass Black',
      category: 'Themes',
      action: () => setTheme('glass-black'),
    },
    {
      id: 'cmd-clear-terminal',
      title: 'Clear Terminal Output',
      category: 'Terminal',
      action: () => clearTerminal(),
    },
    {
      id: 'cmd-reset-demo',
      title: 'Reset Demo Workspace',
      category: 'Workspace',
      action: () => resetToDemoProject(),
    },
    {
      id: 'cmd-about',
      title: 'About PyLite IDE',
      category: 'System',
      action: () => setAboutDialogOpen(true),
    },
  ];

  const filteredCommands = commandList.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [commandPaletteOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev === 0 ? Math.max(0, filteredCommands.length - 1) : prev - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
        setCommandPaletteOpen(false);
      }
    } else if (e.key === 'Escape') {
      setCommandPaletteOpen(false);
    }
  };

  if (!commandPaletteOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.15 }}
          className="w-full max-w-xl rounded-xl shadow-2xl border overflow-hidden flex flex-col backdrop-blur-xl"
          style={{
            backgroundColor: theme.colors.bgHeader,
            borderColor: theme.colors.border,
            color: theme.colors.textPrimary,
          }}
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3 border-b border-white/10 gap-3">
            <Command size={18} className="text-sky-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent text-sm focus:outline-none font-sans placeholder:text-muted-foreground"
            />
            <kbd className="px-1.5 py-0.5 rounded text-[10px] bg-white/10 text-muted-foreground border border-white/10">
              ESC
            </kbd>
          </div>

          {/* Commands List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filteredCommands.length === 0 ? (
              <div className="p-4 text-center text-xs text-muted-foreground">
                No matching commands found.
              </div>
            ) : (
              filteredCommands.map((cmd, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <div
                    key={cmd.id}
                    onClick={() => {
                      cmd.action();
                      setCommandPaletteOpen(false);
                    }}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer text-xs transition-colors ${
                      isSelected
                        ? 'bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/30'
                        : 'hover:bg-white/5 text-muted-foreground hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] font-mono uppercase bg-white/10 px-1.5 py-0.5 rounded text-muted-foreground">
                        {cmd.category}
                      </span>
                      <span>{cmd.title}</span>
                    </div>

                    {cmd.shortcut && (
                      <kbd className="px-1.5 py-0.5 rounded text-[10px] bg-white/10 font-mono text-amber-300 border border-white/10">
                        {cmd.shortcut}
                      </kbd>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

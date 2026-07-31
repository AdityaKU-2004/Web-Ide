import React, { useState } from 'react';
import {
  Bug,
  Command,
  Info,
  Moon,
  Play,
  RotateCcw,
  Settings,
  Square,
  Sun,
  Code2,
  FolderTree,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { ThemeId } from '../../types';

export const Titlebar: React.FC = () => {
  const {
    theme: themeId,
    setTheme,
    files,
    activeFileId,
    isExecuting,
    runCurrentFile,
    debugCurrentFile,
    stopExecution,
    setCommandPaletteOpen,
    setSettingsDialogOpen,
    setAboutDialogOpen,
    resetToDemoProject,
    toggleRightPanel,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const activeFile = files.find((f) => f.id === activeFileId);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showProjectMenu, setShowProjectMenu] = useState(false);

  return (
    <header
      className="h-10 flex items-center justify-between px-3 text-xs font-medium border-b select-none shrink-0 z-20"
      style={{
        backgroundColor: theme.colors.bgTitleBar,
        borderColor: theme.colors.border,
        color: theme.colors.textPrimary,
      }}
    >
      {/* Left: Branding & Project Dropdown */}
      <div className="flex items-center gap-3">
        {/* App Logo */}
        <div className="flex items-center gap-2 font-bold text-sm tracking-wide bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
          <Code2 className="text-sky-400 shrink-0" size={18} />
          <span>PyLite IDE</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded border border-sky-500/30 text-sky-400 bg-sky-500/10 font-mono font-normal">
            Browser
          </span>
        </div>

        <div className="h-4 w-px bg-white/10 mx-1" />

        {/* Project Selector Menu */}
        <div className="relative">
          <button
            onClick={() => setShowProjectMenu(!showProjectMenu)}
            className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-white/10 transition-colors"
            title="Current Workspace Project"
          >
            <FolderTree size={14} className="text-sky-400" />
            <span className="font-semibold">Weather App</span>
            <ChevronDown size={12} className="opacity-60" />
          </button>

          {showProjectMenu && (
            <div
              className="absolute top-full left-0 mt-1 w-56 rounded-md shadow-2xl border p-1 z-50 backdrop-blur-md"
              style={{
                backgroundColor: theme.colors.bgHeader,
                borderColor: theme.colors.border,
              }}
            >
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground opacity-60">
                Workspace Projects
              </div>
              <button
                onClick={() => setShowProjectMenu(false)}
                className="w-full text-left px-2 py-1.5 rounded flex items-center justify-between text-xs hover:bg-white/10 font-semibold"
              >
                <span>🌤️ Weather App (Active)</span>
                <span className="text-[10px] text-emerald-400">Default</span>
              </button>
              <div className="my-1 border-t border-white/10" />
              <button
                onClick={() => {
                  resetToDemoProject();
                  setShowProjectMenu(false);
                }}
                className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 text-xs text-amber-400 hover:bg-white/10"
              >
                <RotateCcw size={13} />
                <span>Reset Demo Project</span>
              </button>
            </div>
          )}
        </div>

        {/* Active File Badge */}
        {activeFile && (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            <span className="truncate max-w-[160px] font-mono">{activeFile.name}</span>
          </div>
        )}
      </div>

      {/* Center: Command Palette Trigger Button */}
      <button
        onClick={() => setCommandPaletteOpen(true)}
        className="flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-xs font-mono text-muted-foreground"
        title="Open Command Palette (Ctrl+Shift+P)"
      >
        <Command size={13} className="text-sky-400" />
        <span className="hidden sm:inline">Search commands or files...</span>
        <kbd className="hidden lg:inline-block px-1.5 py-0.2 text-[10px] bg-white/10 rounded font-sans border border-white/10">
          Ctrl+Shift+P
        </kbd>
      </button>

      {/* Right: Actions (Run, Debug, Stop, Theme, Settings, Info) */}
      <div className="flex items-center gap-1.5">
        {/* Run / Stop / Debug Controls */}
        {isExecuting ? (
          <button
            onClick={stopExecution}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-medium shadow transition-all"
            title="Stop Execution"
          >
            <Square size={13} fill="currentColor" />
            <span className="hidden sm:inline">Stop</span>
          </button>
        ) : (
          <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded border border-white/10">
            <button
              onClick={runCurrentFile}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-medium shadow transition-all"
              title="Run Active File (Ctrl+Enter)"
            >
              <Play size={13} fill="currentColor" />
              <span className="hidden sm:inline">Run</span>
            </button>
            <button
              onClick={debugCurrentFile}
              className="p-1 rounded hover:bg-white/10 text-amber-400 transition-colors"
              title="Start Debugger"
            >
              <Bug size={14} />
            </button>
          </div>
        )}

        <div className="h-4 w-px bg-white/10 mx-1" />

        {/* Theme Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className="p-1.5 rounded hover:bg-white/10 transition-colors"
            title="Change Theme"
          >
            {theme.type === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          {showThemeMenu && (
            <div
              className="absolute top-full right-0 mt-1 w-48 rounded-md shadow-2xl border p-1 z-50 backdrop-blur-md"
              style={{
                backgroundColor: theme.colors.bgHeader,
                borderColor: theme.colors.border,
              }}
            >
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground opacity-60">
                Select Color Theme
              </div>
              {Object.values(THEMES).map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id as ThemeId);
                    setShowThemeMenu(false);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between transition-colors ${
                    themeId === t.id ? 'bg-sky-500/20 text-sky-400 font-bold' : 'hover:bg-white/10'
                  }`}
                >
                  <span>{t.name}</span>
                  <span
                    className="w-3 h-3 rounded-full border border-white/20"
                    style={{ backgroundColor: t.colors.bgApp }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Panel Toggle */}
        <button
          onClick={toggleRightPanel}
          className="p-1.5 rounded hover:bg-white/10 transition-colors text-muted-foreground"
          title="Toggle Details Sidebar"
        >
          <Sparkles size={15} className="text-amber-400" />
        </button>

        {/* Settings Dialog Trigger */}
        <button
          onClick={() => setSettingsDialogOpen(true)}
          className="p-1.5 rounded hover:bg-white/10 transition-colors"
          title="Open Settings (Ctrl+,)"
        >
          <Settings size={15} />
        </button>

        {/* About Dialog Trigger */}
        <button
          onClick={() => setAboutDialogOpen(true)}
          className="p-1.5 rounded hover:bg-white/10 transition-colors"
          title="About PyLite IDE"
        >
          <Info size={15} />
        </button>
      </div>
    </header>
  );
};

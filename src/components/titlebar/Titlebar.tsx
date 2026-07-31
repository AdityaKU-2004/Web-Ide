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
      className="h-9 flex items-center justify-between px-3 text-xs font-medium border-b border-[#1E1E1E] select-none shrink-0 z-20"
      style={{
        backgroundColor: theme.colors.bgTitleBar,
        color: theme.colors.textPrimary,
      }}
    >
      {/* Left: Window Dots & App Logo / Title */}
      <div className="flex items-center gap-3">
        {/* Window Controls */}
        <div className="flex items-center gap-1.5 mr-1">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
        </div>

        {/* App Logo & Title */}
        <div className="flex items-center gap-2 font-bold text-xs tracking-wide text-[#969696]">
          <Code2 className="text-[#007ACC] shrink-0" size={16} />
          <span className="text-[#D4D4D4]">PyLite IDE</span>
          <span className="text-[10px] text-[#969696]">
            — {activeFile ? activeFile.name : 'main.py'} (Weather App)
          </span>
        </div>

        {/* Project Selector Menu */}
        <div className="relative hidden md:block">
          <button
            onClick={() => setShowProjectMenu(!showProjectMenu)}
            className="flex items-center gap-1.5 px-2 py-0.5 rounded hover:bg-[#454545] transition-colors text-xs text-[#969696]"
            title="Current Workspace Project"
          >
            <FolderTree size={13} className="text-[#007ACC]" />
            <span className="font-medium text-[#D4D4D4]">Weather-App-Pro</span>
            <ChevronDown size={12} className="opacity-60" />
          </button>

          {showProjectMenu && (
            <div
              className="absolute top-full left-0 mt-1 w-56 rounded-md shadow-2xl border border-[#454545] p-1 z-50 backdrop-blur-md bg-[#252526]"
            >
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#969696]">
                Workspace Projects
              </div>
              <button
                onClick={() => setShowProjectMenu(false)}
                className="w-full text-left px-2 py-1.5 rounded flex items-center justify-between text-xs hover:bg-[#37373D] text-[#D4D4D4] font-semibold"
              >
                <span>🌤️ Weather-App-Pro</span>
                <span className="text-[10px] text-[#89D185]">Active</span>
              </button>
              <div className="my-1 border-t border-[#454545]" />
              <button
                onClick={() => {
                  resetToDemoProject();
                  setShowProjectMenu(false);
                }}
                className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 text-xs text-amber-400 hover:bg-[#37373D]"
              >
                <RotateCcw size={13} />
                <span>Reset Demo Project</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Center: Search / Command Palette Bar */}
      <div className="flex-1 flex justify-center max-w-lg mx-4">
        <div
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full h-6 bg-[#3C3C3C] border border-[#454545] rounded-md px-3 flex items-center justify-between cursor-pointer hover:border-[#007ACC] transition-all"
        >
          <span className="text-[11px] text-[#969696] font-sans truncate">
            Search files or commands (Ctrl + P)
          </span>
          <kbd className="text-[10px] text-[#969696] font-mono shrink-0">Ctrl+P</kbd>
        </div>
      </div>

      {/* Right: Actions & User Avatar */}
      <div className="flex items-center gap-2">
        {/* Run / Stop Buttons */}
        {isExecuting ? (
          <button
            onClick={stopExecution}
            className="p-1 hover:bg-[#454545] rounded text-[#D16969] transition-colors"
            title="Stop Execution"
          >
            <Square size={15} fill="currentColor" />
          </button>
        ) : (
          <div className="flex items-center gap-1">
            <button
              onClick={runCurrentFile}
              className="p-1 hover:bg-[#454545] rounded text-[#89D185] transition-colors"
              title="Run Python File (Ctrl+Enter)"
            >
              <Play size={15} fill="currentColor" />
            </button>
            <button
              onClick={debugCurrentFile}
              className="p-1 hover:bg-[#454545] rounded text-amber-400 transition-colors"
              title="Start Debugger"
            >
              <Bug size={15} />
            </button>
          </div>
        )}

        <div className="w-px h-4 bg-[#454545] mx-0.5" />

        {/* User Profile Avatar */}
        <div
          className="w-6 h-6 rounded-full bg-[#512DA8] flex items-center justify-center text-[10px] font-bold text-white shadow"
          title="Logged in as User"
        >
          JD
        </div>

        {/* Theme Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className="p-1.5 rounded hover:bg-[#454545] text-[#969696] hover:text-white transition-colors"
            title="Change Theme"
          >
            {theme.type === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
          </button>

          {showThemeMenu && (
            <div
              className="absolute top-full right-0 mt-1 w-48 rounded-md shadow-2xl border border-[#454545] p-1 z-50 bg-[#252526]"
            >
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#969696]">
                Select Theme
              </div>
              {Object.values(THEMES).map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id as ThemeId);
                    setShowThemeMenu(false);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between transition-colors ${
                    themeId === t.id ? 'bg-[#007ACC] text-white font-bold' : 'hover:bg-[#37373D] text-[#D4D4D4]'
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
          className="p-1.5 rounded hover:bg-[#454545] transition-colors text-[#969696] hover:text-white"
          title="Toggle Details Sidebar"
        >
          <Sparkles size={14} className="text-amber-400" />
        </button>

        {/* Settings Dialog Trigger */}
        <button
          onClick={() => setSettingsDialogOpen(true)}
          className="p-1.5 rounded hover:bg-[#454545] transition-colors text-[#969696] hover:text-white"
          title="Open Settings (Ctrl+,)"
        >
          <Settings size={14} />
        </button>

        {/* About Dialog Trigger */}
        <button
          onClick={() => setAboutDialogOpen(true)}
          className="p-1.5 rounded hover:bg-[#454545] transition-colors text-[#969696] hover:text-white"
          title="About PyLite IDE"
        >
          <Info size={14} />
        </button>
      </div>
    </header>
  );
};

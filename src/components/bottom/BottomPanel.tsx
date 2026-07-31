import React, { useRef } from 'react';
import {
  AlertCircle,
  Bug,
  ChevronDown,
  ChevronUp,
  Play,
  Terminal as TerminalIcon,
  X,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { BottomTab } from '../../types';
import { MockTerminal } from '../terminal/MockTerminal';
import { OutputPanel } from '../output/OutputPanel';
import { ProblemsPanel } from '../problems/ProblemsPanel';
import { DebugConsole } from '../debug/DebugConsole';

export const BottomPanel: React.FC = () => {
  const {
    bottomPanelOpen,
    bottomPanelTab,
    bottomPanelHeight,
    setBottomPanelTab,
    toggleBottomPanel,
    setBottomPanelHeight,
    theme: themeId,
    problems,
    outputs,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const isDraggingRef = useRef(false);

  if (!bottomPanelOpen) {
    return (
      <div
        className="flex items-center justify-between px-3 py-1 border-t text-xs select-none cursor-pointer hover:bg-white/5 transition-colors"
        style={{
          backgroundColor: theme.colors.bgPanel,
          borderColor: theme.colors.border,
          color: theme.colors.textSecondary,
        }}
        onClick={toggleBottomPanel}
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-semibold text-emerald-400">
            <TerminalIcon size={13} />
            Terminal
          </span>
          <span className="flex items-center gap-1 font-semibold text-sky-400">
            <Play size={13} />
            Output ({outputs.length})
          </span>
          <span className="flex items-center gap-1 font-semibold text-amber-400">
            <AlertCircle size={13} />
            Problems ({problems.length})
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
          <span>Expand Panel</span>
          <ChevronUp size={14} />
        </div>
      </div>
    );
  }

  const tabs: { id: BottomTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'terminal', label: 'Terminal', icon: <TerminalIcon size={14} /> },
    { id: 'output', label: 'Output', icon: <Play size={14} />, badge: outputs.length },
    { id: 'problems', label: 'Problems', icon: <AlertCircle size={14} />, badge: problems.length },
    { id: 'debug', label: 'Debug Console', icon: <Bug size={14} /> },
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingRef.current = true;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const windowHeight = window.innerHeight;
      // Clamp height between 120px and 600px
      const newHeight = Math.max(120, Math.min(600, windowHeight - moveEvent.clientY));
      setBottomPanelHeight(newHeight);
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div
      className="relative flex flex-col border-t shrink-0 select-none overflow-hidden"
      style={{
        height: `${bottomPanelHeight}px`,
        backgroundColor: theme.colors.bgPanel,
        borderColor: theme.colors.border,
      }}
    >
      {/* Top Resizable Drag Handle */}
      <div
        onMouseDown={handleMouseDown}
        className="absolute top-0 left-0 right-0 h-1 cursor-row-resize hover:bg-sky-500/50 active:bg-sky-500 transition-colors z-20"
      />

      {/* Tabs Header */}
      <div className="h-9 px-4 flex items-center justify-between border-b border-[#333333] bg-[#1E1E1E] shrink-0">
        <div className="flex items-center gap-6 h-full">
          {tabs.map((tab) => {
            const isActive = bottomPanelTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setBottomPanelTab(tab.id)}
                className={`h-full flex items-center gap-1.5 text-[11px] font-bold uppercase transition-colors tracking-wide ${
                  isActive
                    ? 'text-[#BBBBBB] border-b-2 border-b-white'
                    : 'text-[#858585] hover:text-[#BBBBBB]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#007ACC] text-white text-[10px] font-mono">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Panel Controls */}
        <div className="flex items-center gap-1 text-[#858585]">
          <button
            onClick={toggleBottomPanel}
            className="p-1 hover:bg-[#333333] hover:text-white rounded transition-colors"
            title="Minimize Panel"
          >
            <ChevronDown size={14} />
          </button>
          <button
            onClick={toggleBottomPanel}
            className="p-1 hover:bg-[#333333] hover:text-white rounded transition-colors"
            title="Close Panel"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Panel Body Content */}
      <div className="flex-1 overflow-hidden">
        {bottomPanelTab === 'terminal' && <MockTerminal />}
        {bottomPanelTab === 'output' && <OutputPanel />}
        {bottomPanelTab === 'problems' && <ProblemsPanel />}
        {bottomPanelTab === 'debug' && <DebugConsole />}
      </div>
    </div>
  );
};

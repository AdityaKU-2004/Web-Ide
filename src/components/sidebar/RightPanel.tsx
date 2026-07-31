import React from 'react';
import {
  BookOpen,
  Box,
  ChevronRight,
  ListTree,
  Package,
  Variable,
  X,
  ExternalLink,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { RightPanelTab } from '../../types';
import { INITIAL_OUTLINE, INITIAL_SCOPE_VARIABLES } from '../../data/mockData';

export const RightPanel: React.FC = () => {
  const {
    rightPanelOpen,
    rightPanelTab,
    rightPanelWidth,
    setRightPanelTab,
    toggleRightPanel,
    theme: themeId,
    packages,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];

  if (!rightPanelOpen || !rightPanelTab) return null;

  const tabs: { id: RightPanelTab; label: string; icon: React.ReactNode }[] = [
    { id: 'outline', label: 'Outline', icon: <ListTree size={14} /> },
    { id: 'variables', label: 'Variables', icon: <Variable size={14} /> },
    { id: 'docs', label: 'Docs', icon: <BookOpen size={14} /> },
    { id: 'packageInfo', label: 'Package Info', icon: <Package size={14} /> },
  ];

  return (
    <aside
      className="flex flex-col h-full border-l shrink-0 select-none overflow-hidden relative"
      style={{
        width: `${rightPanelWidth}px`,
        backgroundColor: theme.colors.bgSidebar,
        borderColor: theme.colors.border,
      }}
    >
      {/* Header Tabs */}
      <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02]">
        <div className="flex items-center">
          {tabs.map((tab) => {
            const isActive = rightPanelTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setRightPanelTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs border-r border-white/5 transition-colors ${
                  isActive
                    ? 'text-sky-300 font-bold bg-white/5 border-b-2 border-b-sky-400'
                    : 'text-muted-foreground hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={toggleRightPanel}
          className="p-1.5 hover:bg-white/10 transition-colors text-muted-foreground hover:text-white mr-1"
          title="Close details panel"
        >
          <X size={14} />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-3 text-xs">
        {/* Outline View */}
        {rightPanelTab === 'outline' && (
          <div className="space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Code Symbols
            </div>
            <div className="space-y-1.5 font-mono text-[11px]">
              {INITIAL_OUTLINE.map((sym) => (
                <div key={sym.id} className="p-1.5 rounded bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 font-bold text-sky-300">
                    <Box size={13} className="text-amber-400 shrink-0" />
                    <span>{sym.name}</span>
                    <span className="text-[9px] text-muted-foreground font-sans ml-auto">
                      L{sym.line}
                    </span>
                  </div>
                  {sym.children && (
                    <div className="pl-4 pt-1 space-y-1 border-l border-white/10 mt-1">
                      {sym.children.map((child) => (
                        <div key={child.id} className="flex items-center justify-between text-muted-foreground">
                          <span>{child.name}</span>
                          <span className="text-[9px]">L{child.line}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Debug Scope Variables */}
        {rightPanelTab === 'variables' && (
          <div className="space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
              <span>Scope Variables</span>
              <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-400 text-[9px]">
                Active Debugger
              </span>
            </div>
            <div className="space-y-2">
              {INITIAL_SCOPE_VARIABLES.map((v) => (
                <div key={v.name} className="p-2 rounded bg-white/5 border border-white/5 font-mono">
                  <div className="flex items-center justify-between text-sky-300 font-bold mb-1">
                    <span>{v.name}</span>
                    <span className="text-[9px] text-muted-foreground font-sans bg-white/10 px-1 rounded">
                      {v.type}
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-300 truncate">{v.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documentation Viewer */}
        {rightPanelTab === 'docs' && (
          <div className="space-y-3 leading-relaxed">
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Python 3.11 Standard Docs
            </div>

            <div className="p-3 rounded border border-white/10 bg-white/5 space-y-2">
              <h3 className="font-bold text-sky-300 text-sm">weather.WeatherClient</h3>
              <p className="text-muted-foreground text-[11px]">
                High-level API wrapper for asynchronous REST weather telemetry retrieval.
              </p>
              <div className="p-2 bg-black/40 rounded font-mono text-[10px] text-amber-300">
                def get_current_weather(self, city: str) -&gt; dict
              </div>
            </div>

            <div className="p-3 rounded border border-white/10 bg-white/5 space-y-2">
              <h3 className="font-bold text-sky-300 text-sm">random.uniform(a, b)</h3>
              <p className="text-muted-foreground text-[11px]">
                Return a random floating point number N such that a &lt;= N &lt;= b for a &lt;= b.
              </p>
            </div>
          </div>
        )}

        {/* Package Info View */}
        {rightPanelTab === 'packageInfo' && (
          <div className="space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Selected Package Overview
            </div>
            {packages.slice(0, 3).map((pkg) => (
              <div key={pkg.name} className="p-3 rounded border border-white/10 bg-white/5 space-y-1.5">
                <div className="flex items-center justify-between font-bold text-sky-300">
                  <span>{pkg.name}</span>
                  <span className="text-[10px] text-muted-foreground font-mono">v{pkg.version}</span>
                </div>
                <p className="text-[11px] text-muted-foreground">{pkg.description}</p>
                <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-1 border-t border-white/5">
                  <span>Author: {pkg.author || 'PyPI'}</span>
                  <span className="text-emerald-400 font-mono">{pkg.size}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

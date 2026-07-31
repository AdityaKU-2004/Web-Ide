import React from 'react';
import {
  X,
  Pin,
  FileCode2,
  FileText,
  ChevronRight,
  Split,
  Maximize2,
  XCircle,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';

const getTabIcon = (fileName: string) => {
  const ext = fileName.split('.').pop()?.toLowerCase();
  if (ext === 'py') return <FileCode2 size={14} className="text-amber-400 shrink-0" />;
  if (ext === 'md') return <FileText size={14} className="text-sky-400 shrink-0" />;
  return <FileText size={14} className="text-emerald-400 shrink-0" />;
};

export const TabBar: React.FC = () => {
  const {
    openTabs,
    activeFileId,
    files,
    setActiveFile,
    closeTab,
    closeAllTabs,
    pinTab,
    theme: themeId,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const activeFile = files.find((f) => f.id === activeFileId);

  return (
    <div
      className="flex flex-col border-b select-none shrink-0"
      style={{
        backgroundColor: theme.colors.bgHeader,
        borderColor: theme.colors.border,
      }}
    >
      {/* Tab Row */}
      <div className="flex items-center justify-between overflow-x-auto no-scrollbar">
        <div className="flex items-center">
          {openTabs.map((tab) => {
            const file = files.find((f) => f.id === tab.fileId);
            if (!file) return null;

            const isActive = activeFileId === tab.fileId;

            return (
              <div
                key={tab.fileId}
                onClick={() => setActiveFile(file.id)}
                className={`group flex items-center gap-2 px-3 py-2 text-xs border-r border-white/5 cursor-pointer transition-all relative ${
                  isActive
                    ? 'bg-sky-500/10 text-sky-300 font-semibold'
                    : 'hover:bg-white/5 text-muted-foreground hover:text-white'
                }`}
                style={{
                  backgroundColor: isActive ? theme.colors.bgEditor : undefined,
                }}
              >
                {/* Active Accent Top Border */}
                {isActive && (
                  <span className="absolute top-0 left-0 right-0 h-0.5 bg-sky-400" />
                )}

                {/* Tab File Icon */}
                {getTabIcon(file.name)}

                {/* File Name */}
                <span className="truncate max-w-[140px] font-mono">{file.name}</span>

                {/* Unsaved / Dirty Circle or Pin */}
                {tab.isDirty ? (
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" title="Unsaved changes" />
                ) : tab.isPinned ? (
                  <Pin size={12} className="text-amber-400 shrink-0" fill="currentColor" />
                ) : null}

                {/* Close Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(file.id);
                  }}
                  className="p-0.5 rounded opacity-0 group-hover:opacity-100 hover:bg-white/20 transition-all text-muted-foreground hover:text-white ml-1"
                  title="Close tab"
                >
                  <X size={12} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Tab Controls (Close All, Split View) */}
        {openTabs.length > 0 && (
          <div className="flex items-center gap-1 px-2 text-muted-foreground">
            <button
              onClick={() => closeAllTabs()}
              className="p-1 rounded hover:bg-white/10 transition-colors"
              title="Close all tabs"
            >
              <XCircle size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Breadcrumbs Row */}
      {activeFile && (
        <div className="flex items-center gap-1 px-3 py-1 text-[11px] font-mono text-muted-foreground border-t border-white/5 bg-white/[0.02]">
          <span>Weather App</span>
          <ChevronRight size={12} />
          <span className="text-sky-300 font-semibold">{activeFile.name}</span>
        </div>
      )}
    </div>
  );
};

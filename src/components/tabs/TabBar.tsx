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
  if (ext === 'py') return <FileCode2 size={14} className="text-[#3572A5] shrink-0" />;
  if (ext === 'md') return <FileText size={14} className="text-[#757575] shrink-0" />;
  return <FileText size={14} className="text-[#D16D6D] shrink-0" />;
};

export const TabBar: React.FC = () => {
  const {
    openTabs,
    activeFileId,
    files,
    setActiveFile,
    closeTab,
    closeAllTabs,
  } = useIDEStore();

  const activeFile = files.find((f) => f.id === activeFileId);

  return (
    <div className="flex flex-col border-b border-[#1E1E1E] select-none shrink-0 bg-[#252526]">
      {/* Tab Row */}
      <div className="h-9 flex items-center justify-between overflow-x-auto no-scrollbar">
        <div className="flex h-full items-center">
          {openTabs.map((tab) => {
            const file = files.find((f) => f.id === tab.fileId);
            if (!file) return null;

            const isActive = activeFileId === tab.fileId;

            return (
              <div
                key={tab.fileId}
                onClick={() => setActiveFile(file.id)}
                className={`group flex h-full items-center gap-2 px-4 text-[12px] border-r cursor-pointer transition-colors relative ${
                  isActive
                    ? 'bg-[#1E1E1E] text-white font-medium border-t-2 border-t-[#007ACC] border-r-[#252526]'
                    : 'hover:bg-[#2A2D2E] text-[#969696] hover:text-white border-r-[#1E1E1E]'
                }`}
              >
                {/* Tab File Icon */}
                {getTabIcon(file.name)}

                {/* File Name */}
                <span className="truncate max-w-[140px] font-mono">{file.name}</span>

                {/* Unsaved / Dirty Circle or Pin */}
                {tab.isDirty ? (
                  <span className="w-2 h-2 rounded-full bg-[#E2C08D] shrink-0" title="Unsaved changes" />
                ) : tab.isPinned ? (
                  <Pin size={12} className="text-amber-400 shrink-0" fill="currentColor" />
                ) : null}

                {/* Close Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(file.id);
                  }}
                  className="p-0.5 rounded opacity-60 group-hover:opacity-100 hover:bg-[#333333] transition-all text-[#969696] hover:text-white ml-1"
                  title="Close tab"
                >
                  <X size={12} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Tab Controls (Close All) */}
        {openTabs.length > 0 && (
          <div className="flex items-center gap-1 px-2 text-[#858585]">
            <button
              onClick={() => closeAllTabs()}
              className="p-1 rounded hover:bg-[#333333] transition-colors hover:text-white"
              title="Close all tabs"
            >
              <XCircle size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Breadcrumbs Row */}
      {activeFile && (
        <div className="flex items-center gap-1 px-3 py-1 text-[11px] font-mono text-[#858585] border-t border-[#1E1E1E] bg-[#1E1E1E]">
          <span>Weather-App-Pro</span>
          <ChevronRight size={12} />
          <span className="text-white font-semibold">{activeFile.name}</span>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { History, Pin, FileCode2, Clock, RotateCcw } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

export const HistoryPanel: React.FC = () => {
  const { files, openTabs, openFileInTab, pinTab, resetToDemoProject } = useIDEStore();

  const pinnedTabs = openTabs.filter((t) => t.isPinned);
  const recentFiles = files.filter((f) => f.type === 'file');

  return (
    <div className="flex flex-col h-full text-xs p-3 select-none">
      <div className="uppercase tracking-wider text-[10px] font-bold text-muted-foreground mb-3 flex items-center gap-1.5">
        <History size={14} className="text-sky-400" />
        <span>File & Project History</span>
      </div>

      {/* Pinned Files */}
      {pinnedTabs.length > 0 && (
        <div className="mb-4">
          <div className="text-[11px] font-semibold text-amber-400 mb-2 flex items-center gap-1">
            <Pin size={12} />
            <span>Pinned Tabs ({pinnedTabs.length})</span>
          </div>
          <div className="space-y-1">
            {pinnedTabs.map((t) => {
              const file = files.find((f) => f.id === t.fileId);
              if (!file) return null;

              return (
                <div
                  key={t.fileId}
                  onClick={() => openFileInTab(file.id)}
                  className="flex items-center justify-between p-2 rounded bg-white/5 border border-amber-500/20 hover:bg-white/10 cursor-pointer"
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileCode2 size={14} className="text-amber-400 shrink-0" />
                    <span className="font-mono text-xs">{file.name}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      pinTab(file.id);
                    }}
                    className="p-1 text-amber-400 hover:text-white"
                  >
                    <Pin size={12} fill="currentColor" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* All Workspace Files */}
      <div className="flex-1 overflow-y-auto">
        <div className="text-[11px] font-semibold text-muted-foreground mb-2 flex items-center gap-1">
          <Clock size={12} />
          <span>Recent Files in Project</span>
        </div>

        <div className="space-y-1">
          {recentFiles.map((file) => (
            <div
              key={file.id}
              onClick={() => openFileInTab(file.id)}
              className="flex items-center justify-between p-2 rounded hover:bg-white/5 cursor-pointer text-muted-foreground hover:text-white transition-colors"
            >
              <div className="flex items-center gap-2 truncate">
                <FileCode2 size={14} className="text-sky-400 shrink-0" />
                <span className="font-mono text-xs">{file.name}</span>
              </div>
              <span className="text-[10px] text-muted-foreground font-mono">
                {file.language || 'txt'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer action */}
      <div className="border-t border-white/10 pt-3 mt-2">
        <button
          onClick={resetToDemoProject}
          className="w-full flex items-center justify-center gap-2 py-1.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-semibold transition-colors"
        >
          <RotateCcw size={13} />
          <span>Reset Workspace Demo</span>
        </button>
      </div>
    </div>
  );
};

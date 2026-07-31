import React from 'react';
import { FilePlus, FolderPlus, RefreshCw, MinusSquare, Play } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

interface ExplorerToolbarProps {
  onNewFile: () => void;
  onNewFolder: () => void;
  onCollapseAll?: () => void;
}

export const ExplorerToolbar: React.FC<ExplorerToolbarProps> = ({
  onNewFile,
  onNewFolder,
  onCollapseAll,
}) => {
  const { resetToDemoProject, runCurrentFile, activeFileId } = useIDEStore();

  return (
    <div className="flex items-center justify-between px-3 py-2 border-b border-[#333333] bg-[#252526] uppercase tracking-wider text-[10px] font-bold text-[#858585]">
      <span className="truncate">Explorer</span>
      <div className="flex items-center gap-1">
        {activeFileId && (
          <button
            onClick={() => runCurrentFile()}
            className="p-1 rounded hover:bg-[#333333] text-emerald-400 hover:text-emerald-300 transition-colors"
            title="Run Active File"
          >
            <Play size={13} fill="currentColor" />
          </button>
        )}
        <button
          onClick={onNewFile}
          className="p-1 rounded hover:bg-[#333333] text-[#858585] hover:text-white transition-colors"
          title="New File"
        >
          <FilePlus size={14} />
        </button>
        <button
          onClick={onNewFolder}
          className="p-1 rounded hover:bg-[#333333] text-[#858585] hover:text-white transition-colors"
          title="New Folder"
        >
          <FolderPlus size={14} />
        </button>
        {onCollapseAll && (
          <button
            onClick={onCollapseAll}
            className="p-1 rounded hover:bg-[#333333] text-[#858585] hover:text-white transition-colors"
            title="Collapse All Folders"
          >
            <MinusSquare size={14} />
          </button>
        )}
        <button
          onClick={resetToDemoProject}
          className="p-1 rounded hover:bg-[#333333] text-[#858585] hover:text-white transition-colors"
          title="Reset Demo Project"
        >
          <RefreshCw size={13} />
        </button>
      </div>
    </div>
  );
};

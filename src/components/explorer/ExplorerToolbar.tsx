import React from 'react';
import { FilePlus, FolderPlus, RefreshCw, MinusSquare } from 'lucide-react';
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
  const { resetToDemoProject } = useIDEStore();

  return (
    <div className="flex items-center justify-between px-3 py-2 border-b border-[#333333] bg-[#252526] uppercase tracking-wider text-[10px] font-bold text-[#858585]">
      <span className="truncate">Explorer: Weather App</span>
      <div className="flex items-center gap-1">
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

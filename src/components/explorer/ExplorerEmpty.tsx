import React from 'react';
import { FolderOpen, Plus } from 'lucide-react';

interface ExplorerEmptyProps {
  onCreateFile: () => void;
}

export const ExplorerEmpty: React.FC<ExplorerEmptyProps> = ({ onCreateFile }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 text-center text-[#858585]">
      <FolderOpen size={36} className="mb-2 text-[#454545]" />
      <p className="text-xs mb-3 font-medium">No files found in workspace</p>
      <button
        onClick={onCreateFile}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#007ACC] hover:bg-[#005999] text-white text-xs rounded font-medium transition-colors"
      >
        <Plus size={14} />
        <span>Create File</span>
      </button>
    </div>
  );
};

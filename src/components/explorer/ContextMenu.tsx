import React from 'react';
import {
  FilePlus,
  FolderPlus,
  Edit2,
  Trash2,
  Copy,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Play,
} from 'lucide-react';
import { FileNode } from '../../types';
import { useIDEStore } from '../../store/useIDEStore';

interface ContextMenuProps {
  x: number;
  y: number;
  node: FileNode;
  onClose: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, node, onClose }) => {
  const {
    setCreateFileDialog,
    setRenameFileDialog,
    setDeleteFileDialog,
    addToast,
    toggleFolderOpen,
    runFile,
  } = useIDEStore();

  const handleCopyPath = () => {
    navigator.clipboard.writeText(node.path);
    addToast({
      type: 'info',
      title: 'Path Copied',
      message: `Copied path '${node.path}' to clipboard`,
    });
    onClose();
  };

  const handleDuplicate = () => {
    const ext = node.name.includes('.') ? `.${node.name.split('.').pop()}` : '';
    const baseName = node.name.replace(ext, '');
    const dupName = `${baseName}_copy${ext}`;
    useIDEStore.getState().createFileNode(dupName, node.parentId || undefined, node.type);
    onClose();
  };

  return (
    <div
      className="fixed z-50 w-48 rounded-md shadow-2xl border border-[#454545] p-1 bg-[#252526] text-xs text-[#D4D4D4] animate-in fade-in zoom-in-95 duration-100"
      style={{ top: y, left: x }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="px-2 py-1 text-[10px] font-bold truncate text-[#858585] uppercase">
        {node.name}
      </div>
      <div className="my-1 border-t border-[#333333]" />

      {node.type === 'file' && (
        <>
          <button
            onClick={() => {
              runFile(node.id);
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-emerald-900/40 text-emerald-400 font-semibold transition-colors"
          >
            <Play size={13} fill="currentColor" />
            <span>Run {node.name}</span>
          </button>
          <div className="my-1 border-t border-[#333333]" />
        </>
      )}

      {node.type === 'folder' ? (
        <>
          <button
            onClick={() => {
              setCreateFileDialog({ isOpen: true, parentId: node.id, type: 'file' });
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-[#37373D]"
          >
            <FilePlus size={13} className="text-[#007ACC]" />
            <span>New File</span>
          </button>
          <button
            onClick={() => {
              setCreateFileDialog({ isOpen: true, parentId: node.id, type: 'folder' });
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-[#37373D]"
          >
            <FolderPlus size={13} className="text-[#007ACC]" />
            <span>New Folder</span>
          </button>
          <button
            onClick={() => {
              toggleFolderOpen(node.id);
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-[#37373D]"
          >
            {node.isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
            <span>{node.isOpen ? 'Collapse Folder' : 'Expand Folder'}</span>
          </button>
          <div className="my-1 border-t border-[#333333]" />
        </>
      ) : null}

      <button
        onClick={handleDuplicate}
        className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-[#37373D]"
      >
        <Copy size={13} />
        <span>Duplicate</span>
      </button>

      <button
        onClick={handleCopyPath}
        className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-[#37373D]"
      >
        <ExternalLink size={13} />
        <span>Copy Path</span>
      </button>

      <button
        onClick={() => {
          setRenameFileDialog({ isOpen: true, fileId: node.id });
          onClose();
        }}
        className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-[#37373D]"
      >
        <Edit2 size={13} />
        <span>Rename</span>
      </button>

      <div className="my-1 border-t border-[#333333]" />

      <button
        onClick={() => {
          setDeleteFileDialog({ isOpen: true, fileId: node.id });
          onClose();
        }}
        className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-rose-900/30 text-rose-400"
      >
        <Trash2 size={13} />
        <span>Delete</span>
      </button>
    </div>
  );
};

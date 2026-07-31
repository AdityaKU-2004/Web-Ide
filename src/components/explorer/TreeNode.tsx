import React from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  Play,
} from 'lucide-react';
import { FileNode } from '../../types';
import { useIDEStore } from '../../store/useIDEStore';

interface TreeNodeProps {
  node: FileNode;
  depth?: number;
  onContextMenu: (e: React.MouseEvent, node: FileNode) => void;
}

const getFileIcon = (fileName: string) => {
  const ext = fileName.split('.').pop()?.toLowerCase();
  if (ext === 'py') return <FileCode2 size={15} className="text-[#3572A5] shrink-0" />;
  if (ext === 'md') return <FileText size={15} className="text-[#757575] shrink-0" />;
  if (ext === 'json' || ext === 'txt') return <FileText size={15} className="text-[#D16D6D] shrink-0" />;
  return <FileText size={15} className="text-[#BBBBBB] shrink-0" />;
};

export const TreeNode: React.FC<TreeNodeProps> = ({ node, depth = 0, onContextMenu }) => {
  const {
    files,
    activeFileId,
    openFileInTab,
    toggleFolderOpen,
    runFile,
  } = useIDEStore();

  const isActive = activeFileId === node.id;
  const isFolder = node.type === 'folder';

  // Draggable hook
  const { attributes, listeners, setNodeRef: setDragRef, transform, isDragging } = useDraggable({
    id: node.id,
    data: { node },
  });

  // Droppable hook (if folder)
  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: node.id,
    data: { node },
    disabled: !isFolder,
  });

  const style: React.CSSProperties = {
    paddingLeft: `${depth * 12 + 8}px`,
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.4 : 1,
  };

  const childrenNodes = isFolder
    ? files.filter((f) => node.childrenIds?.includes(f.id))
    : [];

  const combinedRef = (element: HTMLDivElement | null) => {
    setDragRef(element);
    if (isFolder) {
      setDropRef(element);
    }
  };

  return (
    <div>
      <div
        ref={combinedRef}
        {...attributes}
        {...listeners}
        onClick={() => {
          if (isFolder) {
            toggleFolderOpen(node.id);
          } else {
            openFileInTab(node.id);
          }
        }}
        onContextMenu={(e) => onContextMenu(e, node)}
        className={`group flex items-center justify-between px-2 py-1 cursor-pointer text-[13px] select-none transition-colors rounded ${
          isOver ? 'bg-[#007ACC]/30 ring-1 ring-[#007ACC]' : ''
        } ${
          isActive
            ? 'bg-[#37373D] text-white font-semibold'
            : 'hover:bg-[#2A2D2E] text-[#BBBBBB] hover:text-white'
        }`}
        style={style}
      >
        <div className="flex items-center gap-2 min-w-0 pr-1">
          {isFolder ? (
            <>
              {node.isOpen ? (
                <ChevronDown size={14} className="shrink-0 text-[#BBBBBB]" />
              ) : (
                <ChevronRight size={14} className="shrink-0 text-[#BBBBBB]" />
              )}
              {node.isOpen ? (
                <FolderOpen size={15} className="text-[#007ACC] shrink-0" />
              ) : (
                <Folder size={15} className="text-[#007ACC] shrink-0" />
              )}
            </>
          ) : (
            getFileIcon(node.name)
          )}
          <span className="truncate">{node.name}</span>
        </div>

        {!isFolder && (
          <div className="flex items-center gap-1 shrink-0 ml-auto">
            <button
              onClick={(e) => {
                e.stopPropagation();
                runFile(node.id);
              }}
              className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 transition-all"
              title={`Run ${node.name}`}
            >
              <Play size={12} fill="currentColor" />
            </button>
            {isActive && <div className="w-2 h-2 rounded-full bg-[#E2C08D] shrink-0" />}
          </div>
        )}
      </div>

      {/* Children */}
      {isFolder && node.isOpen && childrenNodes.length > 0 && (
        <div className="flex flex-col">
          {childrenNodes.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              onContextMenu={onContextMenu}
            />
          ))}
        </div>
      )}
    </div>
  );
};

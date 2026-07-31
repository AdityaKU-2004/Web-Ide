import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  FilePlus,
  FolderPlus,
  FolderTree,
  Folder,
  FolderOpen,
  FileText,
  Trash2,
  Edit2,
  Search,
  MoreVertical,
  MinusSquare,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { FileNode } from '../../types';

interface FileItemProps {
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

const FileItem: React.FC<FileItemProps> = ({ node, depth = 0, onContextMenu }) => {
  const {
    files,
    activeFileId,
    openFileInTab,
    toggleFolderOpen,
  } = useIDEStore();

  const isActive = activeFileId === node.id;
  const isFolder = node.type === 'folder';

  const childrenNodes = isFolder
    ? files.filter((f) => node.childrenIds?.includes(f.id))
    : [];

  return (
    <div>
      <div
        onClick={() => {
          if (isFolder) {
            toggleFolderOpen(node.id);
          } else {
            openFileInTab(node.id);
          }
        }}
        onContextMenu={(e) => onContextMenu(e, node)}
        className={`group flex items-center justify-between px-2 py-1 cursor-pointer text-[13px] select-none transition-colors rounded ${
          isActive
            ? 'bg-[#37373D] text-white font-semibold'
            : 'hover:bg-[#2A2D2E] text-[#BBBBBB] hover:text-white'
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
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

        {/* Status dot or dirty file indicator */}
        {!isFolder && isActive && (
          <div className="w-2 h-2 rounded-full bg-[#E2C08D] shrink-0 ml-auto" />
        )}
      </div>

      {/* Render Folder Children */}
      {isFolder && node.isOpen && childrenNodes.length > 0 && (
        <div className="flex flex-col">
          {childrenNodes.map((child) => (
            <FileItem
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

export const FileExplorer: React.FC = () => {
  const {
    files,
    theme: themeId,
    setCreateFileDialog,
    setRenameFileDialog,
    setDeleteFileDialog,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const [filterText, setFilterText] = useState('');

  // Context Menu state
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    node: FileNode;
  } | null>(null);

  const rootNodes = files.filter(
    (f) => !f.parentId || f.parentId === 'root-weather-app'
  );

  const handleContextMenu = (e: React.MouseEvent, node: FileNode) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      node,
    });
  };

  const filteredFiles = filterText
    ? files.filter(
        (f) => f.type === 'file' && f.name.toLowerCase().includes(filterText.toLowerCase())
      )
    : null;

  return (
    <div
      className="flex flex-col h-full text-xs select-none relative"
      onClick={() => setContextMenu(null)}
    >
      {/* Explorer Header Controls */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/5 uppercase tracking-wider text-[10px] font-bold text-muted-foreground">
        <span>Explorer: Weather App</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCreateFileDialog({ isOpen: true, type: 'file' })}
            className="p-1 rounded hover:bg-white/10 transition-colors"
            title="New File (Ctrl+N)"
          >
            <FilePlus size={14} />
          </button>
          <button
            onClick={() => setCreateFileDialog({ isOpen: true, type: 'folder' })}
            className="p-1 rounded hover:bg-white/10 transition-colors"
            title="New Folder"
          >
            <FolderPlus size={14} />
          </button>
        </div>
      </div>

      {/* Quick Search in Explorer */}
      <div className="p-2 border-b border-white/5">
        <div className="relative flex items-center">
          <Search size={13} className="absolute left-2.5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter files..."
            className="w-full pl-8 pr-2 py-1 bg-white/5 rounded border border-white/10 text-xs focus:outline-none focus:border-sky-500/50"
          />
        </div>
      </div>

      {/* File Tree Area */}
      <div className="flex-1 overflow-y-auto p-1 py-2">
        {filteredFiles ? (
          <div>
            <div className="px-2 py-1 text-[10px] text-muted-foreground uppercase font-semibold">
              Search Results ({filteredFiles.length})
            </div>
            {filteredFiles.map((file) => (
              <FileItem key={file.id} node={file} onContextMenu={handleContextMenu} />
            ))}
          </div>
        ) : (
          rootNodes.map((root) => (
            <FileItem key={root.id} node={root} onContextMenu={handleContextMenu} />
          ))
        )}
      </div>

      {/* Context Menu Overlay */}
      {contextMenu && (
        <div
          className="fixed z-50 w-44 rounded-md shadow-2xl border p-1 backdrop-blur-md"
          style={{
            top: contextMenu.y,
            left: contextMenu.x,
            backgroundColor: theme.colors.bgHeader,
            borderColor: theme.colors.border,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-2 py-1 text-[10px] font-bold truncate opacity-60">
            {contextMenu.node.name}
          </div>
          <div className="my-1 border-t border-white/10" />
          {contextMenu.node.type === 'folder' && (
            <>
              <button
                onClick={() => {
                  setCreateFileDialog({
                    isOpen: true,
                    parentId: contextMenu.node.id,
                    type: 'file',
                  });
                  setContextMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-white/10 text-xs"
              >
                <FilePlus size={13} />
                <span>New File</span>
              </button>
              <button
                onClick={() => {
                  setCreateFileDialog({
                    isOpen: true,
                    parentId: contextMenu.node.id,
                    type: 'folder',
                  });
                  setContextMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-white/10 text-xs"
              >
                <FolderPlus size={13} />
                <span>New Folder</span>
              </button>
            </>
          )}
          <button
            onClick={() => {
              setRenameFileDialog({ isOpen: true, fileId: contextMenu.node.id });
              setContextMenu(null);
            }}
            className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-white/10 text-xs"
          >
            <Edit2 size={13} />
            <span>Rename</span>
          </button>
          <button
            onClick={() => {
              setDeleteFileDialog({ isOpen: true, fileId: contextMenu.node.id });
              setContextMenu(null);
            }}
            className="w-full text-left px-2 py-1.5 rounded flex items-center gap-2 hover:bg-white/10 text-rose-400 hover:bg-rose-500/10 text-xs"
          >
            <Trash2 size={13} />
            <span>Delete</span>
          </button>
        </div>
      )}
    </div>
  );
};

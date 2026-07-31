import React, { useState } from 'react';
import { useIDEStore } from '../../store/useIDEStore';
import { FileNode } from '../../types';
import { ExplorerToolbar } from './ExplorerToolbar';
import { SearchBar } from './SearchBar';
import { ExplorerTree } from './ExplorerTree';
import { ExplorerEmpty } from './ExplorerEmpty';
import { ContextMenu } from './ContextMenu';
import { CreateDialog } from './CreateDialog';
import { RenameDialog } from './RenameDialog';
import { DeleteDialog } from './DeleteDialog';

export const Explorer: React.FC = () => {
  const {
    files,
    setCreateFileDialog,
    toggleFolderOpen,
  } = useIDEStore();

  const [filterText, setFilterText] = useState('');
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
    setContextMenu({ x: e.clientX, y: e.clientY, node });
  };

  const handleCollapseAll = () => {
    files.forEach((f) => {
      if (f.type === 'folder' && f.isOpen) {
        toggleFolderOpen(f.id);
      }
    });
  };

  const filteredFiles = filterText
    ? files.filter(
        (f) => f.type === 'file' && f.name.toLowerCase().includes(filterText.toLowerCase())
      )
    : null;

  return (
    <div
      className="flex flex-col h-full text-xs select-none relative bg-[#1E1E1E]"
      onClick={() => setContextMenu(null)}
    >
      <ExplorerToolbar
        onNewFile={() => setCreateFileDialog({ isOpen: true, type: 'file' })}
        onNewFolder={() => setCreateFileDialog({ isOpen: true, type: 'folder' })}
        onCollapseAll={handleCollapseAll}
      />

      <SearchBar value={filterText} onChange={setFilterText} />

      <div className="flex-1 overflow-y-auto p-1 py-2">
        {files.length === 0 ? (
          <ExplorerEmpty onCreateFile={() => setCreateFileDialog({ isOpen: true, type: 'file' })} />
        ) : filteredFiles ? (
          <div>
            <div className="px-2 py-1 text-[10px] text-[#858585] uppercase font-semibold">
              Search Results ({filteredFiles.length})
            </div>
            <ExplorerTree nodes={filteredFiles} onContextMenu={handleContextMenu} />
          </div>
        ) : (
          <ExplorerTree nodes={rootNodes} onContextMenu={handleContextMenu} />
        )}
      </div>

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          node={contextMenu.node}
          onClose={() => setContextMenu(null)}
        />
      )}

      {/* Dialogs */}
      <CreateDialog />
      <RenameDialog />
      <DeleteDialog />
    </div>
  );
};

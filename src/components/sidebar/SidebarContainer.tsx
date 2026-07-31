import React, { useRef } from 'react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { FileExplorer } from '../explorer/FileExplorer';
import { SearchPanel } from './SearchPanel';
import { PackagesPanel } from './PackagesPanel';
import { SnippetsPanel } from './SnippetsPanel';
import { HistoryPanel } from './HistoryPanel';

export const SidebarContainer: React.FC = () => {
  const {
    activeSidebarTab,
    sidebarCollapsed,
    sidebarWidth,
    setSidebarWidth,
    theme: themeId,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const isDraggingRef = useRef(false);

  if (sidebarCollapsed || !activeSidebarTab) {
    return null;
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingRef.current = true;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!isDraggingRef.current) return;
      // Clamp sidebar width between 180px and 500px
      const newWidth = Math.max(180, Math.min(500, moveEvent.clientX - 56));
      setSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div
      className="relative flex flex-col h-full border-r shrink-0 select-none overflow-hidden"
      style={{
        width: `${sidebarWidth}px`,
        backgroundColor: theme.colors.bgSidebar,
        borderColor: theme.colors.border,
      }}
    >
      {/* Active Sidebar Content */}
      <div className="flex-1 overflow-hidden">
        {activeSidebarTab === 'explorer' && <FileExplorer />}
        {activeSidebarTab === 'search' && <SearchPanel />}
        {activeSidebarTab === 'packages' && <PackagesPanel />}
        {activeSidebarTab === 'snippets' && <SnippetsPanel />}
        {activeSidebarTab === 'history' && <HistoryPanel />}
      </div>

      {/* Resizable Drag Handle */}
      <div
        onMouseDown={handleMouseDown}
        className="absolute top-0 right-0 bottom-0 w-1 cursor-col-resize hover:bg-sky-500/50 active:bg-sky-500 transition-colors z-20"
      />
    </div>
  );
};

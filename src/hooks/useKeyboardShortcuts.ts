import { useEffect } from 'react';
import { useIDEStore } from '../store/useIDEStore';

export function useKeyboardShortcuts() {
  const {
    setCommandPaletteOpen,
    runCurrentFile,
    activeFileId,
    markFileClean,
    toggleSidebar,
    toggleBottomPanel,
    setSettingsDialogOpen,
    setCreateFileDialog,
    addToast,
  } = useIDEStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const ctrlOrCmd = isMac ? e.metaKey : e.ctrlKey;

      // Command Palette: Ctrl+Shift+P / Cmd+Shift+P or Ctrl+P
      if (ctrlOrCmd && e.shiftKey && (e.key === 'P' || e.key === 'p')) {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }

      if (ctrlOrCmd && (e.key === 'P' || e.key === 'p') && !e.shiftKey) {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }

      // Save file: Ctrl+S / Cmd+S
      if (ctrlOrCmd && (e.key === 'S' || e.key === 's')) {
        e.preventDefault();
        if (activeFileId) {
          markFileClean(activeFileId);
          addToast({ type: 'success', title: 'File Saved', message: 'Changes persisted to storage' });
        }
        return;
      }

      // Run File: Ctrl+Enter / Cmd+Enter
      if (ctrlOrCmd && e.key === 'Enter') {
        e.preventDefault();
        runCurrentFile();
        return;
      }

      // Toggle Sidebar: Ctrl+B / Cmd+B
      if (ctrlOrCmd && (e.key === 'B' || e.key === 'b')) {
        e.preventDefault();
        toggleSidebar();
        return;
      }

      // Toggle Bottom Panel: Ctrl+`
      if (ctrlOrCmd && e.key === '`') {
        e.preventDefault();
        toggleBottomPanel();
        return;
      }

      // Settings: Ctrl+, / Cmd+,
      if (ctrlOrCmd && e.key === ',') {
        e.preventDefault();
        setSettingsDialogOpen(true);
        return;
      }

      // New File: Ctrl+N / Cmd+N
      if (ctrlOrCmd && (e.key === 'N' || e.key === 'n')) {
        e.preventDefault();
        setCreateFileDialog({ isOpen: true, type: 'file' });
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    setCommandPaletteOpen,
    runCurrentFile,
    activeFileId,
    markFileClean,
    toggleSidebar,
    toggleBottomPanel,
    setSettingsDialogOpen,
    setCreateFileDialog,
    addToast,
  ]);
}

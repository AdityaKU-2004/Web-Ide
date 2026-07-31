import { useIDEStore } from '../store/useIDEStore';
import { useCommandStore } from '../store/useCommandStore';
import { THEMES } from '../constants/themes';

export const useCommandPalette = () => {
  const { commandPaletteOpen, setCommandPaletteOpen } = useIDEStore();
  const commandStore = useCommandStore();

  return {
    isOpen: commandPaletteOpen,
    open: () => setCommandPaletteOpen(true),
    close: () => setCommandPaletteOpen(false),
    toggle: () => setCommandPaletteOpen(!commandPaletteOpen),
    ...commandStore,
  };
};

export const useTheme = () => {
  const { theme, setTheme } = useIDEStore();
  const themeConfig = THEMES[theme] || THEMES['vs-dark'];

  return {
    themeId: theme,
    themeConfig,
    setTheme,
  };
};

export const useToast = () => {
  const { toasts, addToast, removeToast } = useIDEStore();
  return { toasts, addToast, removeToast };
};

export const useSettings = () => {
  const { settings, updateSettings, settingsDialogOpen, setSettingsDialogOpen } = useIDEStore();
  return {
    settings,
    updateSettings,
    isOpen: settingsDialogOpen,
    open: () => setSettingsDialogOpen(true),
    close: () => setSettingsDialogOpen(false),
  };
};

export const useExplorer = () => {
  const {
    files,
    activeFileId,
    openTabs,
    openFileInTab,
    closeTab,
    createFileNode,
    renameFileNode,
    deleteFileNode,
  } = useIDEStore();

  return {
    files,
    activeFileId,
    openTabs,
    openFileInTab,
    closeTab,
    createFileNode,
    renameFileNode,
    deleteFileNode,
  };
};

export const useTerminal = () => {
  const { terminalEntries, addTerminalEntry, clearTerminal } = useIDEStore();
  return {
    entries: terminalEntries,
    addEntry: addTerminalEntry,
    clear: clearTerminal,
  };
};

export const usePanels = () => {
  const {
    sidebarCollapsed,
    toggleSidebar,
    bottomPanelOpen,
    toggleBottomPanel,
    rightPanelOpen,
    toggleRightPanel,
  } = useIDEStore();

  return {
    sidebarCollapsed,
    toggleSidebar,
    bottomPanelOpen,
    toggleBottomPanel,
    rightPanelOpen,
    toggleRightPanel,
  };
};

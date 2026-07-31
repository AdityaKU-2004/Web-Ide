import { create } from 'zustand';
import {
  BottomTab,
  DiagnosticProblem,
  EditorSettings,
  EditorTab,
  ExecutionResult,
  FileNode,
  PythonPackage,
  RightPanelTab,
  SidebarTab,
  TerminalEntry,
  ThemeId,
  ToastNotification,
} from '../types';
import { INITIAL_DIAGNOSTICS, INITIAL_FILES, MOCK_PACKAGES } from '../data/mockData';
import { deleteFileFromDB, saveAllFilesToDB, saveFileToDB, saveSettingToDB } from '../services/db';
import { pythonRuntime } from '../services/python/Runtime';

interface IDEState {
  // Theme & Appearance
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;

  // Editor Settings
  settings: EditorSettings;
  updateSettings: (newSettings: Partial<EditorSettings>) => void;

  // Files & Explorer
  files: FileNode[];
  activeFileId: string | null;
  openTabs: EditorTab[];
  setFiles: (files: FileNode[]) => void;
  openFileInTab: (fileId: string) => void;
  closeTab: (fileId: string) => void;
  closeAllTabs: () => void;
  pinTab: (fileId: string) => void;
  setActiveFile: (fileId: string | null) => void;
  updateFileContent: (fileId: string, content: string) => void;
  markFileClean: (fileId: string) => void;
  toggleFolderOpen: (folderId: string) => void;
  createFileNode: (name: string, parentId?: string, type?: 'file' | 'folder') => string;
  renameFileNode: (fileId: string, newName: string) => void;
  deleteFileNode: (fileId: string) => void;
  resetToDemoProject: () => void;

  // Sidebar Layout
  activeSidebarTab: SidebarTab | null;
  sidebarWidth: number;
  sidebarCollapsed: boolean;
  setActiveSidebarTab: (tab: SidebarTab | null) => void;
  setSidebarWidth: (width: number) => void;
  toggleSidebar: () => void;

  // Right Panel
  rightPanelTab: RightPanelTab | null;
  rightPanelOpen: boolean;
  rightPanelWidth: number;
  setRightPanelTab: (tab: RightPanelTab | null) => void;
  toggleRightPanel: () => void;
  setRightPanelWidth: (width: number) => void;

  // Bottom Panel
  bottomPanelTab: BottomTab;
  bottomPanelOpen: boolean;
  bottomPanelHeight: number;
  setBottomPanelTab: (tab: BottomTab) => void;
  toggleBottomPanel: () => void;
  setBottomPanelHeight: (height: number) => void;

  // Terminal & Output
  terminalEntries: TerminalEntry[];
  addTerminalEntry: (entry: Omit<TerminalEntry, 'id' | 'timestamp'>) => void;
  clearTerminal: () => void;
  outputs: ExecutionResult[];
  clearOutputs: () => void;
  problems: DiagnosticProblem[];

  // Execution
  isExecuting: boolean;
  isDebugMode: boolean;
  runCurrentFile: () => void;
  runFile: (fileId: string) => void;
  debugCurrentFile: () => void;
  stopExecution: () => void;

  // Packages
  packages: PythonPackage[];
  installPackage: (packageName: string) => void;
  uninstallPackage: (packageName: string) => void;

  // Modals & Dialogs
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  settingsDialogOpen: boolean;
  setSettingsDialogOpen: (open: boolean) => void;
  aboutDialogOpen: boolean;
  setAboutDialogOpen: (open: boolean) => void;
  exportImportDialogOpen: boolean;
  setExportImportDialogOpen: (open: boolean) => void;
  createFileDialog: { isOpen: boolean; parentId?: string; type?: 'file' | 'folder' };
  setCreateFileDialog: (dialog: { isOpen: boolean; parentId?: string; type?: 'file' | 'folder' }) => void;
  renameFileDialog: { isOpen: boolean; fileId?: string };
  setRenameFileDialog: (dialog: { isOpen: boolean; fileId?: string }) => void;
  deleteFileDialog: { isOpen: boolean; fileId?: string };
  setDeleteFileDialog: (dialog: { isOpen: boolean; fileId?: string }) => void;

  // Toast Notifications
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, 'id'>) => void;
  removeToast: (id: string) => void;

  // Search filter query
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Navigation / Jump to line location
  gotoLocation: { fileId: string; line: number; column?: number; timestamp: number } | null;
  setGotoLocation: (loc: { fileId: string; line: number; column?: number }) => void;
}

const DEFAULT_SETTINGS: EditorSettings = {
  fontSize: 14,
  fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
  tabSize: 4,
  wordWrap: 'on',
  minimap: true,
  lineNumbers: 'on',
  cursorStyle: 'line',
  autoSave: true,
  autoSaveDelay: 1000,
  compactMode: false,
  renderWhitespace: 'none',
  glassmorphism: true,
};

export const useIDEStore = create<IDEState>((set, get) => ({
  // Theme
  theme: 'vs-dark',
  setTheme: (theme) => {
    set({ theme });
    saveSettingToDB('theme', theme);
  },

  // Settings
  settings: DEFAULT_SETTINGS,
  updateSettings: (newSettings) => {
    set((state) => {
      const updated = { ...state.settings, ...newSettings };
      saveSettingToDB('settings', updated);
      return { settings: updated };
    });
  },

  // Files & Explorer
  files: INITIAL_FILES,
  activeFileId: 'file-main-py',
  openTabs: [
    { fileId: 'file-main-py', isPinned: true },
    { fileId: 'file-api-py' },
    { fileId: 'file-readme-md' },
  ],

  setFiles: (files) => {
    set({ files });
    saveAllFilesToDB(files);
  },

  openFileInTab: (fileId) => {
    const { files, openTabs } = get();
    const file = files.find((f) => f.id === fileId);
    if (!file || file.type === 'folder') return;

    const exists = openTabs.some((tab) => tab.fileId === fileId);
    if (!exists) {
      set({
        openTabs: [...openTabs, { fileId }],
        activeFileId: fileId,
      });
    } else {
      set({ activeFileId: fileId });
    }
  },

  closeTab: (fileId) => {
    const { openTabs, activeFileId } = get();
    const filtered = openTabs.filter((tab) => tab.fileId !== fileId);

    let nextActiveId = activeFileId;
    if (activeFileId === fileId) {
      if (filtered.length > 0) {
        nextActiveId = filtered[filtered.length - 1].fileId;
      } else {
        nextActiveId = null;
      }
    }

    set({
      openTabs: filtered,
      activeFileId: nextActiveId,
    });
  },

  closeAllTabs: () => {
    set({ openTabs: [], activeFileId: null });
  },

  pinTab: (fileId) => {
    set((state) => ({
      openTabs: state.openTabs.map((t) =>
        t.fileId === fileId ? { ...t, isPinned: !t.isPinned } : t
      ),
    }));
  },

  setActiveFile: (fileId) => set({ activeFileId: fileId }),

  updateFileContent: (fileId, content) => {
    set((state) => {
      const updatedFiles = state.files.map((file) => {
        if (file.id === fileId) {
          const updated = { ...file, content };
          saveFileToDB(updated);
          return updated;
        }
        return file;
      });

      const updatedTabs = state.openTabs.map((tab) =>
        tab.fileId === fileId ? { ...tab, isDirty: true } : tab
      );

      return { files: updatedFiles, openTabs: updatedTabs };
    });
  },

  markFileClean: (fileId) => {
    set((state) => ({
      openTabs: state.openTabs.map((tab) =>
        tab.fileId === fileId ? { ...tab, isDirty: false } : tab
      ),
    }));
  },

  toggleFolderOpen: (folderId) => {
    set((state) => {
      const updatedFiles = state.files.map((file) => {
        if (file.id === folderId) {
          const updated = { ...file, isOpen: !file.isOpen };
          saveFileToDB(updated);
          return updated;
        }
        return file;
      });
      return { files: updatedFiles };
    });
  },

  createFileNode: (name, parentId = 'root-weather-app', type = 'file') => {
    const { files, addToast } = get();
    const id = `file-${Date.now()}`;
    const parentFolder = files.find((f) => f.id === parentId) || files[0];
    const parentPath = parentFolder ? parentFolder.path : '/Weather App';
    const filePath = `${parentPath}/${name}`;

    const extension = name.split('.').pop()?.toLowerCase();
    let language = 'python';
    if (extension === 'md') language = 'markdown';
    else if (extension === 'json') language = 'json';
    else if (extension === 'txt') language = 'plaintext';

    const defaultContent =
      type === 'file'
        ? language === 'python'
          ? `# ${name}\n# Created with PyLite IDE\n\ndef main():\n    print("Hello from ${name}!")\n\nif __name__ == "__main__":\n    main()\n`
          : `# ${name}\n`
        : undefined;

    const newNode: FileNode = {
      id,
      name,
      path: filePath,
      type,
      parentId,
      language: type === 'file' ? language : undefined,
      content: defaultContent,
      childrenIds: type === 'folder' ? [] : undefined,
      isOpen: type === 'folder' ? true : undefined,
    };

    const updatedFiles = files.map((f) => {
      if (f.id === parentId) {
        return { ...f, childrenIds: [...(f.childrenIds || []), id] };
      }
      return f;
    });

    const finalFiles = [...updatedFiles, newNode];
    set({ files: finalFiles });
    saveFileToDB(newNode);

    if (type === 'file') {
      get().openFileInTab(id);
    }

    addToast({
      type: 'success',
      title: `${type === 'file' ? 'File' : 'Folder'} Created`,
      message: `Created '${name}' in ${parentFolder?.name || 'Workspace'}`,
    });

    return id;
  },

  renameFileNode: (fileId, newName) => {
    const { files, addToast } = get();
    const updatedFiles = files.map((file) => {
      if (file.id === fileId) {
        const parts = file.path.split('/');
        parts[parts.length - 1] = newName;
        const newPath = parts.join('/');
        const updated = { ...file, name: newName, path: newPath };
        saveFileToDB(updated);
        return updated;
      }
      return file;
    });
    set({ files: updatedFiles });
    addToast({
      type: 'info',
      title: 'Item Renamed',
      message: `Renamed to '${newName}'`,
    });
  },

  deleteFileNode: (fileId) => {
    const { files, openTabs, activeFileId, addToast } = get();
    const fileToDelete = files.find((f) => f.id === fileId);
    if (!fileToDelete) return;

    // Collect IDs to remove
    const idsToRemove = new Set<string>([fileId]);
    if (fileToDelete.type === 'folder') {
      const collectChildren = (folderId: string) => {
        const folder = files.find((f) => f.id === folderId);
        if (folder?.childrenIds) {
          folder.childrenIds.forEach((childId) => {
            idsToRemove.add(childId);
            collectChildren(childId);
          });
        }
      };
      collectChildren(fileId);
    }

    // Filter files
    const updatedFiles = files
      .filter((f) => !idsToRemove.has(f.id))
      .map((f) => {
        if (f.childrenIds) {
          return {
            ...f,
            childrenIds: f.childrenIds.filter((cid) => !idsToRemove.has(cid)),
          };
        }
        return f;
      });

    // Clean up tabs
    const updatedTabs = openTabs.filter((t) => !idsToRemove.has(t.fileId));
    let nextActiveId = activeFileId;
    if (activeFileId && idsToRemove.has(activeFileId)) {
      nextActiveId = updatedTabs.length > 0 ? updatedTabs[0].fileId : null;
    }

    set({
      files: updatedFiles,
      openTabs: updatedTabs,
      activeFileId: nextActiveId,
    });

    idsToRemove.forEach((id) => deleteFileFromDB(id));

    addToast({
      type: 'warning',
      title: 'Item Deleted',
      message: `Deleted '${fileToDelete.name}'`,
    });
  },

  resetToDemoProject: () => {
    set({
      files: INITIAL_FILES,
      activeFileId: 'file-main-py',
      openTabs: [
        { fileId: 'file-main-py', isPinned: true },
        { fileId: 'file-api-py' },
        { fileId: 'file-readme-md' },
      ],
    });
    saveAllFilesToDB(INITIAL_FILES);
    get().addToast({
      type: 'success',
      title: 'Workspace Reset',
      message: 'Demo project files restored to original state',
    });
  },

  // Sidebar Layout
  activeSidebarTab: 'explorer',
  sidebarWidth: 260,
  sidebarCollapsed: false,
  setActiveSidebarTab: (tab) => {
    const { activeSidebarTab, sidebarCollapsed } = get();
    if (activeSidebarTab === tab && !sidebarCollapsed) {
      set({ sidebarCollapsed: true });
    } else {
      set({ activeSidebarTab: tab, sidebarCollapsed: false });
    }
  },
  setSidebarWidth: (width) => set({ sidebarWidth: width }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  // Right Panel
  rightPanelTab: 'outline',
  rightPanelOpen: false,
  rightPanelWidth: 280,
  setRightPanelTab: (tab) => {
    if (tab === null) {
      set({ rightPanelOpen: false });
    } else {
      set({ rightPanelTab: tab, rightPanelOpen: true });
    }
  },
  toggleRightPanel: () => set((state) => ({ rightPanelOpen: !state.rightPanelOpen })),
  setRightPanelWidth: (width) => set({ rightPanelWidth: width }),

  // Bottom Panel
  bottomPanelTab: 'terminal',
  bottomPanelOpen: true,
  bottomPanelHeight: 220,
  setBottomPanelTab: (tab) => set({ bottomPanelTab: tab, bottomPanelOpen: true }),
  toggleBottomPanel: () => set((state) => ({ bottomPanelOpen: !state.bottomPanelOpen })),
  setBottomPanelHeight: (height) => set({ bottomPanelHeight: height }),

  // Terminal & Output
  terminalEntries: [
    {
      id: 'term-1',
      type: 'system',
      text: 'PyLite IDE Interactive Terminal v1.0.0 (WebAssembly Wasm Shell)',
      timestamp: '12:00:00',
    },
    {
      id: 'term-2',
      type: 'system',
      text: "Type 'help' or 'python main.py' to get started.",
      timestamp: '12:00:01',
    },
  ],
  addTerminalEntry: (entry) => {
    const newEntry: TerminalEntry = {
      ...entry,
      id: `term-${Date.now()}-${Math.random()}`,
      timestamp: new Date().toLocaleTimeString(),
    };
    set((state) => ({ terminalEntries: [...state.terminalEntries, newEntry] }));
  },
  clearTerminal: () => set({ terminalEntries: [] }),

  outputs: [],
  clearOutputs: () => set({ outputs: [] }),
  problems: INITIAL_DIAGNOSTICS,

  // Execution Simulation
  isExecuting: false,
  isDebugMode: false,

  runCurrentFile: () => {
    const { activeFileId, files, addToast, addTerminalEntry, setBottomPanelTab } = get();
    const activeFile = files.find((f) => f.id === activeFileId);
    if (!activeFile) {
      addToast({ type: 'warning', title: 'No File Selected', message: 'Please select a file to execute' });
      return;
    }

    set({ isExecuting: true, bottomPanelOpen: true });
    setBottomPanelTab('output');

    addTerminalEntry({
      type: 'input',
      text: `python ${activeFile.name}`,
    });

    addToast({
      type: 'info',
      title: 'Execution Started',
      message: `Running ${activeFile.name}...`,
    });

    pythonRuntime
      .executeScript(activeFile, files)
      .then((result) => {
        set((state) => ({
          isExecuting: false,
          outputs: [result, ...state.outputs],
        }));

        if (result.stdout) {
          addTerminalEntry({
            type: 'output',
            text: result.stdout,
          });
        }
        if (result.stderr) {
          addTerminalEntry({
            type: 'error',
            text: result.stderr,
          });
        }

        if (result.exitCode === 0) {
          addTerminalEntry({
            type: 'success',
            text: `[Process exited with code 0 in ${result.executionTimeMs}ms]`,
          });
          addToast({
            type: 'success',
            title: 'Execution Finished',
            message: `${activeFile.name} completed successfully in ${result.executionTimeMs}ms`,
          });
        } else {
          addTerminalEntry({
            type: 'error',
            text: `[Process exited with code 1 in ${result.executionTimeMs}ms]`,
          });
          addToast({
            type: 'error',
            title: 'Execution Error',
            message: `${activeFile.name} exited with errors`,
          });
        }
      })
      .catch((err) => {
        set({ isExecuting: false });
        addToast({
          type: 'error',
          title: 'Execution Failed',
          message: String(err),
        });
      });
  },

  runFile: (fileId: string) => {
    const { files, openFileInTab } = get();
    const targetFile = files.find((f) => f.id === fileId);
    if (!targetFile || targetFile.type !== 'file') return;

    openFileInTab(fileId);
    get().runCurrentFile();
  },

  debugCurrentFile: () => {
    const { activeFileId, files, addToast, setRightPanelTab, setBottomPanelTab } = get();
    const activeFile = files.find((f) => f.id === activeFileId);
    if (!activeFile) return;

    set({ isDebugMode: true, isExecuting: true, bottomPanelOpen: true });
    setBottomPanelTab('debug');
    setRightPanelTab('variables');

    addToast({
      type: 'info',
      title: 'Debugger Attached',
      message: `Debugging ${activeFile.name} at line 12 (Breakpoint)`,
    });

    setTimeout(() => {
      set({ isExecuting: false });
    }, 500);
  },

  stopExecution: () => {
    set({ isExecuting: false, isDebugMode: false });
    get().addToast({ type: 'info', title: 'Execution Stopped', message: 'Process terminated by user' });
  },

  // Packages
  packages: MOCK_PACKAGES,
  installPackage: (packageName) => {
    const { packages, addToast } = get();
    set({
      packages: packages.map((pkg) =>
        pkg.name.toLowerCase() === packageName.toLowerCase()
          ? { ...pkg, installed: true, installedVersion: pkg.version }
          : pkg
      ),
    });
    addToast({
      type: 'success',
      title: 'Package Installed',
      message: `Successfully installed '${packageName}'`,
    });
  },

  uninstallPackage: (packageName) => {
    const { packages, addToast } = get();
    set({
      packages: packages.map((pkg) =>
        pkg.name.toLowerCase() === packageName.toLowerCase()
          ? { ...pkg, installed: false, installedVersion: undefined }
          : pkg
      ),
    });
    addToast({
      type: 'info',
      title: 'Package Uninstalled',
      message: `Removed package '${packageName}'`,
    });
  },

  // Modals & Dialogs
  commandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  settingsDialogOpen: false,
  setSettingsDialogOpen: (open) => set({ settingsDialogOpen: open }),
  aboutDialogOpen: false,
  setAboutDialogOpen: (open) => set({ aboutDialogOpen: open }),
  exportImportDialogOpen: false,
  setExportImportDialogOpen: (open) => set({ exportImportDialogOpen: open }),
  createFileDialog: { isOpen: false },
  setCreateFileDialog: (dialog) => set({ createFileDialog: dialog }),
  renameFileDialog: { isOpen: false },
  setRenameFileDialog: (dialog) => set({ renameFileDialog: dialog }),
  deleteFileDialog: { isOpen: false },
  setDeleteFileDialog: (dialog) => set({ deleteFileDialog: dialog }),

  // Toasts
  toasts: [],
  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast: ToastNotification = { ...toast, id, duration: toast.duration || 3500 };
    set((state) => ({ toasts: [...state.toasts, newToast] }));
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  // Search filter query
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),

  // Navigation / Jump to line location
  gotoLocation: null,
  setGotoLocation: (loc) =>
    set({
      gotoLocation: {
        ...loc,
        timestamp: Date.now(),
      },
    }),
}));

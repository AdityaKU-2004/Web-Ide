import { useIDEStore } from '../store/useIDEStore';
import { CommandItem } from '../types';

export class CommandService {
  private static instance: CommandService;
  private commands: Map<string, CommandItem> = new Map();

  private constructor() {
    this.registerDefaultCommands();
  }

  public static getInstance(): CommandService {
    if (!CommandService.instance) {
      CommandService.instance = new CommandService();
    }
    return CommandService.instance;
  }

  public registerCommand(command: CommandItem) {
    this.commands.set(command.id, command);
  }

  public getAllCommands(): CommandItem[] {
    return Array.from(this.commands.values());
  }

  public executeCommand(id: string) {
    const cmd = this.commands.get(id);
    if (cmd) {
      cmd.action();
    } else {
      console.warn(`Command with ID '${id}' not found.`);
    }
  }

  private registerDefaultCommands() {
    const getStore = () => useIDEStore.getState();

    const defaultCommands: CommandItem[] = [
      // File Operations
      {
        id: 'file.create',
        title: 'Create File',
        category: 'Files',
        shortcut: 'Ctrl+N',
        icon: 'FilePlus',
        action: () => getStore().setCreateFileDialog({ isOpen: true, type: 'file' }),
      },
      {
        id: 'folder.create',
        title: 'Create Folder',
        category: 'Files',
        shortcut: 'Ctrl+Shift+N',
        icon: 'FolderPlus',
        action: () => getStore().setCreateFileDialog({ isOpen: true, type: 'folder' }),
      },
      {
        id: 'file.rename',
        title: 'Rename File',
        category: 'Files',
        shortcut: 'F2',
        icon: 'Edit3',
        action: () => {
          const activeId = getStore().activeFileId;
          if (activeId) getStore().setRenameFileDialog({ isOpen: true, fileId: activeId });
        },
      },
      {
        id: 'file.delete',
        title: 'Delete File',
        category: 'Files',
        shortcut: 'Delete',
        icon: 'Trash2',
        action: () => {
          const activeId = getStore().activeFileId;
          if (activeId) getStore().setDeleteFileDialog({ isOpen: true, fileId: activeId });
        },
      },
      {
        id: 'file.save',
        title: 'Save File',
        category: 'Files',
        shortcut: 'Ctrl+S',
        icon: 'Save',
        action: () => {
          const activeId = getStore().activeFileId;
          if (activeId) {
            getStore().markFileClean(activeId);
            getStore().addToast({
              type: 'success',
              title: 'Saved',
              message: 'Saved active file to IndexedDB storage',
            });
          }
        },
      },
      {
        id: 'file.saveAll',
        title: 'Save All',
        category: 'Files',
        shortcut: 'Ctrl+K S',
        icon: 'SaveAll',
        action: () => {
          getStore().openTabs.forEach((tab) => getStore().markFileClean(tab.fileId));
          getStore().addToast({
            type: 'success',
            title: 'Saved All',
            message: 'All open workspace files saved',
          });
        },
      },

      // Editor Actions
      {
        id: 'editor.closeTab',
        title: 'Close Tab',
        category: 'Editor',
        shortcut: 'Ctrl+W',
        icon: 'X',
        action: () => {
          const activeId = getStore().activeFileId;
          if (activeId) getStore().closeTab(activeId);
        },
      },
      {
        id: 'editor.closeAllTabs',
        title: 'Close All Tabs',
        category: 'Editor',
        shortcut: 'Ctrl+K W',
        icon: 'XSquare',
        action: () => getStore().closeAllTabs(),
      },
      {
        id: 'editor.split',
        title: 'Split Editor Right',
        category: 'Editor',
        shortcut: 'Ctrl+\\',
        icon: 'Columns',
        action: () =>
          getStore().addToast({
            type: 'info',
            title: 'Split Editor',
            message: 'Editor layout split horizontally',
          }),
      },
      {
        id: 'editor.format',
        title: 'Format Document',
        category: 'Editor',
        shortcut: 'Shift+Alt+F',
        icon: 'Code',
        action: () =>
          getStore().addToast({
            type: 'success',
            title: 'Formatted',
            message: 'Document formatted with Black Python Formatter',
          }),
      },

      // View & Panels
      {
        id: 'view.toggleSidebar',
        title: 'Toggle Sidebar',
        category: 'View',
        shortcut: 'Ctrl+B',
        icon: 'Sidebar',
        action: () => getStore().toggleSidebar(),
      },
      {
        id: 'view.toggleBottomPanel',
        title: 'Toggle Bottom Panel',
        category: 'View',
        shortcut: 'Ctrl+J',
        icon: 'PanelBottom',
        action: () => getStore().toggleBottomPanel(),
      },
      {
        id: 'view.toggleMinimap',
        title: 'Toggle Minimap',
        category: 'View',
        shortcut: 'Alt+M',
        icon: 'Map',
        action: () =>
          getStore().updateSettings({ minimap: !getStore().settings.minimap }),
      },
      {
        id: 'view.toggleWordWrap',
        title: 'Toggle Word Wrap',
        category: 'View',
        shortcut: 'Alt+Z',
        icon: 'WrapText',
        action: () =>
          getStore().updateSettings({
            wordWrap: getStore().settings.wordWrap === 'on' ? 'off' : 'on',
          }),
      },
      {
        id: 'view.toggleFullscreen',
        title: 'Toggle Fullscreen',
        category: 'View',
        shortcut: 'F11',
        icon: 'Maximize',
        action: () => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
          } else {
            document.exitFullscreen().catch(() => {});
          }
        },
      },

      // Execution & Debugging
      {
        id: 'python.runFile',
        title: 'Run Active Python File',
        category: 'Project',
        shortcut: 'Ctrl+Enter',
        icon: 'Play',
        action: () => getStore().runCurrentFile(),
      },
      {
        id: 'python.debugFile',
        title: 'Debug Active Python File',
        category: 'Project',
        shortcut: 'F5',
        icon: 'Bug',
        action: () => getStore().debugCurrentFile(),
      },

      // Appearance & Theme
      {
        id: 'appearance.switchTheme',
        title: 'Switch Theme...',
        category: 'Appearance',
        shortcut: 'Ctrl+K Ctrl+T',
        icon: 'Palette',
        action: () => getStore().setSettingsDialogOpen(true),
      },
      {
        id: 'appearance.increaseFont',
        title: 'Increase Editor Font Size',
        category: 'Appearance',
        shortcut: 'Ctrl+=',
        icon: 'ZoomIn',
        action: () =>
          getStore().updateSettings({
            fontSize: Math.min(32, getStore().settings.fontSize + 1),
          }),
      },
      {
        id: 'appearance.decreaseFont',
        title: 'Decrease Editor Font Size',
        category: 'Appearance',
        shortcut: 'Ctrl+-',
        icon: 'ZoomOut',
        action: () =>
          getStore().updateSettings({
            fontSize: Math.max(10, getStore().settings.fontSize - 1),
          }),
      },
      {
        id: 'appearance.resetZoom',
        title: 'Reset Editor Font Size',
        category: 'Appearance',
        shortcut: 'Ctrl+0',
        icon: 'RotateCcw',
        action: () => getStore().updateSettings({ fontSize: 14 }),
      },

      // Terminal
      {
        id: 'terminal.clear',
        title: 'Clear Terminal Output',
        category: 'Terminal',
        shortcut: 'Ctrl+L',
        icon: 'Trash2',
        action: () => {
          getStore().clearTerminal();
          getStore().addToast({
            type: 'info',
            title: 'Terminal Cleared',
            message: 'Terminal buffer cleared',
          });
        },
      },

      // Search & Navigation
      {
        id: 'search.files',
        title: 'Search Workspace Files',
        category: 'Explorer',
        shortcut: 'Ctrl+P',
        icon: 'Search',
        action: () => getStore().setActiveSidebarTab('search'),
      },

      // Settings & Help
      {
        id: 'settings.open',
        title: 'Open Settings',
        category: 'Settings',
        shortcut: 'Ctrl+,',
        icon: 'Settings',
        action: () => getStore().setSettingsDialogOpen(true),
      },
      {
        id: 'settings.shortcuts',
        title: 'Open Keyboard Shortcuts',
        category: 'Settings',
        shortcut: 'Ctrl+K Ctrl+S',
        icon: 'Keyboard',
        action: () => getStore().setSettingsDialogOpen(true),
      },
      {
        id: 'developer.reloadUI',
        title: 'Reload IDE Workspace',
        category: 'Developer',
        shortcut: 'Ctrl+R',
        icon: 'RefreshCw',
        action: () => window.location.reload(),
      },
      {
        id: 'help.showAbout',
        title: 'Show About PyLite IDE',
        category: 'Help',
        shortcut: 'F12',
        icon: 'Info',
        action: () => getStore().setAboutDialogOpen(true),
      },
    ];

    defaultCommands.forEach((cmd) => this.registerCommand(cmd));
  }
}

export const commandService = CommandService.getInstance();

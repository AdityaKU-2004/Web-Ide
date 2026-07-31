export type ThemeId = 
  | 'vs-dark' 
  | 'vs-light' 
  | 'github-dark' 
  | 'github-light' 
  | 'one-dark' 
  | 'dracula' 
  | 'nord' 
  | 'tokyo-night' 
  | 'cyber-blue' 
  | 'glass-black' 
  | 'glass-green' 
  | 'glass-purple';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  type: 'dark' | 'light';
  colors: {
    bgApp: string;
    bgSidebar: string;
    bgActivityBar: string;
    bgEditor: string;
    bgPanel: string;
    bgStatusBar: string;
    bgTitleBar: string;
    bgHeader: string;
    bgHover: string;
    bgActive: string;
    border: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    accent: string;
    accentForeground: string;
    accentHover: string;
    selection: string;
    badgeBg: string;
    badgeText: string;
  };
  monacoTheme: string;
}

export type SettingsCategory = 
  | 'appearance' 
  | 'editor' 
  | 'explorer' 
  | 'terminal' 
  | 'accessibility' 
  | 'keyboard' 
  | 'storage' 
  | 'performance' 
  | 'experimental' 
  | 'about';

export interface KeyboardShortcut {
  id: string;
  commandId: string;
  label: string;
  category: string;
  keyCombo: string;
  isCustom?: boolean;
}

export interface FileNode {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'folder';
  content?: string;
  parentId?: string | null;
  childrenIds?: string[];
  isOpen?: boolean;
  isPinned?: boolean;
  language?: string;
  isReadOnly?: boolean;
}

export type SidebarTab = 'explorer' | 'search' | 'packages' | 'snippets' | 'history' | 'settings';

export type BottomTab = 'terminal' | 'output' | 'problems' | 'debug';

export type RightPanelTab = 'docs' | 'outline' | 'variables' | 'packageInfo';

export interface EditorTab {
  fileId: string;
  isDirty?: boolean;
  isPinned?: boolean;
}

export interface EditorSettings {
  fontSize: number;
  fontFamily: string;
  tabSize: number;
  wordWrap: 'on' | 'off' | 'wordWrapColumn';
  minimap: boolean;
  lineNumbers: 'on' | 'off' | 'relative';
  cursorStyle: 'line' | 'block' | 'underline';
  autoSave: boolean;
  autoSaveDelay: number; // in ms
  compactMode: boolean;
  renderWhitespace: 'none' | 'boundary' | 'all';
  glassmorphism: boolean;
}

export interface DiagnosticProblem {
  id: string;
  fileId: string;
  fileName: string;
  line: number;
  column: number;
  message: string;
  severity: 'error' | 'warning' | 'info';
  code?: string;
}

export interface PythonPackage {
  name: string;
  version: string;
  description: string;
  installed: boolean;
  installedVersion?: string;
  size?: string;
  category?: string;
  isPopular?: boolean;
  author?: string;
}

export interface CodeSnippet {
  id: string;
  title: string;
  description: string;
  category: 'control_flow' | 'functions' | 'classes' | 'data_structures' | 'utilities';
  code: string;
}

export interface TerminalEntry {
  id: string;
  type: 'input' | 'output' | 'error' | 'system' | 'success' | 'warning';
  text: string;
  timestamp: string;
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  executionTimeMs: number;
  memoryUsedMb: number;
  timestamp: string;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info' | 'loading';
  title: string;
  message?: string;
  duration?: number;
  persistent?: boolean;
  onUndo?: () => void;
  undoLabel?: string;
}

export interface CommandItem {
  id: string;
  title: string;
  category: string;
  shortcut?: string;
  icon?: string;
  action: () => void;
}

export interface OutlineSymbol {
  id: string;
  name: string;
  kind: 'class' | 'function' | 'variable' | 'import';
  line: number;
  children?: OutlineSymbol[];
}

export interface ScopeVariable {
  name: string;
  type: string;
  value: string;
  scope: 'local' | 'global' | 'builtin';
}

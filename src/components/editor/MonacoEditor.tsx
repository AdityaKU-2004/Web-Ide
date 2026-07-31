import React, { useRef, useEffect, useState } from 'react';
import Editor, { OnMount, loader } from '@monaco-editor/react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { Code2, Command } from 'lucide-react';

loader.config({ paths: { vs: '/vs' } });

export const MonacoEditor: React.FC = () => {
  const {
    files,
    activeFileId,
    updateFileContent,
    theme: themeId,
    settings,
    runCurrentFile,
    setCommandPaletteOpen,
    resetToDemoProject,
    markFileClean,
    addToast,
    openFileInTab,
    openTabs,
    setActiveFile,
    gotoLocation,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const activeFile = files.find((f) => f.id === activeFileId);
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<any>(null);

  // Map to store editor viewStates (cursor & scroll position) for each file
  const editorStatesRef = useRef<Map<string, any>>(new Map());
  const activeFileIdRef = useRef<string | null>(activeFileId);

  const [isLoading, setIsLoading] = useState(true);

  // Sync ref
  useEffect(() => {
    activeFileIdRef.current = activeFileId;
  }, [activeFileId]);

  // Handle Editor Mount & Theme Definitions
  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    setIsLoading(false);

    // Define custom monaco themes for rich visuals
    monaco.editor.defineTheme('dracula-theme', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'ff79c6', fontStyle: 'bold' },
        { token: 'string', foreground: 'f1fa8c' },
        { token: 'number', foreground: 'bd93f9' },
      ],
      colors: {
        'editor.background': '#282a36',
        'editor.foreground': '#f8f8f2',
        'editorCursor.foreground': '#aeafad',
        'editor.lineHighlightBackground': '#44475a40',
      },
    });

    monaco.editor.defineTheme('github-dark-theme', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '8b949e', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'ff7b72', fontStyle: 'bold' },
        { token: 'string', foreground: 'a5d6ff' },
        { token: 'number', foreground: '79c0ff' },
      ],
      colors: {
        'editor.background': '#0d1117',
        'editor.foreground': '#c9d1d9',
        'editor.lineHighlightBackground': '#161b22',
      },
    });

    monaco.editor.defineTheme('one-dark-theme', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '5c6370', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'c678dd', fontStyle: 'bold' },
        { token: 'string', foreground: '98c379' },
        { token: 'number', foreground: 'd19a66' },
      ],
      colors: {
        'editor.background': '#282c34',
        'editor.foreground': '#abb2bf',
        'editor.lineHighlightBackground': '#2c313a',
      },
    });

    monaco.editor.defineTheme('nord-theme', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '4c566a', fontStyle: 'italic' },
        { token: 'keyword', foreground: '81a1c1', fontStyle: 'bold' },
        { token: 'string', foreground: 'a3be8c' },
        { token: 'number', foreground: 'b48ead' },
      ],
      colors: {
        'editor.background': '#2e3440',
        'editor.foreground': '#eceff4',
        'editor.lineHighlightBackground': '#3b4252',
      },
    });

    monaco.editor.defineTheme('cyber-theme', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '00838f', fontStyle: 'italic' },
        { token: 'keyword', foreground: '00e5ff', fontStyle: 'bold' },
        { token: 'string', foreground: '80deea' },
        { token: 'number', foreground: 'ff4081' },
      ],
      colors: {
        'editor.background': '#090d16',
        'editor.foreground': '#e0f7fa',
        'editor.lineHighlightBackground': '#121a2e',
      },
    });

    // Save shortcut (Ctrl+S)
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      const activeId = activeFileIdRef.current;
      if (activeId) {
        markFileClean(activeId);
        addToast({
          type: 'success',
          title: 'File Saved',
          message: 'Saved changes to disk (Local IndexedDB)',
        });
      }
    });

    // Run Code shortcut (Ctrl+Enter)
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runCurrentFile();
    });

    // Command Palette (Ctrl+Shift+P)
    editor.addCommand(
      monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyP,
      () => {
        setCommandPaletteOpen(true);
      }
    );

    // Ctrl+Tab (Next Tab)
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Tab, () => {
      const state = useIDEStore.getState();
      if (state.openTabs.length > 1) {
        const currIndex = state.openTabs.findIndex((t) => t.fileId === state.activeFileId);
        const nextIndex = (currIndex + 1) % state.openTabs.length;
        setActiveFile(state.openTabs[nextIndex].fileId);
      }
    });
  };

  // Restore & Save viewState when switching active files
  useEffect(() => {
    if (!editorRef.current || !activeFile) return;

    // Restore viewState if saved
    const savedState = editorStatesRef.current.get(activeFile.id);
    if (savedState) {
      editorRef.current.restoreViewState(savedState);
    }
    editorRef.current.focus();

    return () => {
      if (editorRef.current && activeFile) {
        const viewState = editorRef.current.saveViewState();
        editorStatesRef.current.set(activeFile.id, viewState);
      }
    };
  }, [activeFileId]);

  // Handle Jump to line location (e.g. from Search)
  useEffect(() => {
    if (!editorRef.current || !gotoLocation || !activeFile) return;

    if (gotoLocation.fileId === activeFile.id) {
      const line = gotoLocation.line;
      const column = gotoLocation.column || 1;

      editorRef.current.revealLineInCenter(line);
      editorRef.current.setPosition({ lineNumber: line, column });
      editorRef.current.focus();

      if (monacoRef.current) {
        const decorations = editorRef.current.deltaDecorations(
          [],
          [
            {
              range: new monacoRef.current.Range(line, 1, line, 1),
              options: {
                isWholeLine: true,
                className: 'bg-sky-500/30 border-l-2 border-sky-400',
              },
            },
          ]
        );

        setTimeout(() => {
          if (editorRef.current) {
            editorRef.current.deltaDecorations(decorations, []);
          }
        }, 2000);
      }
    }
  }, [gotoLocation, activeFileId]);

  // Determine monaco theme name based on theme config
  const getMonacoThemeName = () => {
    if (themeId === 'dracula') return 'dracula-theme';
    if (themeId === 'github-dark') return 'github-dark-theme';
    if (themeId === 'one-dark') return 'one-dark-theme';
    if (themeId === 'nord') return 'nord-theme';
    if (themeId === 'cyber-blue') return 'cyber-theme';
    return theme.monacoTheme;
  };

  if (!activeFile) {
    return (
      <div
        className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none bg-[#1E1E1E]"
        style={{ color: theme.colors.textPrimary }}
      >
        <div className="p-6 rounded-2xl bg-[#252526] border border-[#333333] max-w-md w-full shadow-2xl flex flex-col items-center gap-4">
          <div className="p-3.5 rounded-xl bg-[#007ACC]/20 text-[#007ACC]">
            <Code2 size={40} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">PyLite IDE</h2>
            <p className="text-xs text-[#858585] mt-1">
              Production-grade browser Python IDE with Monaco & local storage
            </p>
          </div>

          <div className="w-full space-y-2 text-xs font-mono text-left bg-[#1E1E1E] p-3.5 rounded-lg border border-[#333333]">
            <div className="flex justify-between items-center text-[#969696]">
              <span>Command Palette</span>
              <kbd className="px-1.5 py-0.5 bg-[#333333] rounded text-[10px] text-[#007ACC]">
                Ctrl+Shift+P
              </kbd>
            </div>
            <div className="flex justify-between items-center text-[#969696]">
              <span>Quick Open</span>
              <kbd className="px-1.5 py-0.5 bg-[#333333] rounded text-[10px] text-[#89D185]">
                Ctrl+P
              </kbd>
            </div>
            <div className="flex justify-between items-center text-[#969696]">
              <span>Run File</span>
              <kbd className="px-1.5 py-0.5 bg-[#333333] rounded text-[10px] text-amber-400">
                Ctrl+Enter
              </kbd>
            </div>
            <div className="flex justify-between items-center text-[#969696]">
              <span>Save File</span>
              <kbd className="px-1.5 py-0.5 bg-[#333333] rounded text-[10px] text-sky-400">
                Ctrl+S
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full">
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="flex-1 py-2 rounded-md bg-[#007ACC] hover:bg-[#005999] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Command size={15} />
              <span>Open Command Palette</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative h-full w-full overflow-hidden bg-[#1E1E1E]">
      {/* Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex flex-col gap-2 p-4 bg-[#1E1E1E] animate-pulse">
          <div className="h-4 w-1/3 bg-[#333333] rounded" />
          <div className="h-4 w-1/2 bg-[#333333] rounded" />
          <div className="h-4 w-1/4 bg-[#333333] rounded" />
          <div className="h-4 w-2/3 bg-[#333333] rounded" />
        </div>
      )}

      <Editor
        height="100%"
        width="100%"
        language={activeFile.language || 'python'}
        value={activeFile.content || ''}
        theme={getMonacoThemeName()}
        onChange={(val) => updateFileContent(activeFile.id, val || '')}
        onMount={handleEditorMount}
        beforeMount={(monaco) => {
          if (typeof window !== 'undefined') {
            monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
              noSemanticValidation: true,
              noSyntaxValidation: false,
            });
          }
        }}
        options={{
          fontSize: settings.fontSize,
          fontFamily: settings.fontFamily,
          tabSize: settings.tabSize,
          wordWrap: settings.wordWrap,
          minimap: { enabled: settings.minimap },
          lineNumbers: settings.lineNumbers,
          cursorStyle: settings.cursorStyle,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          bracketPairColorization: { enabled: true },
          autoIndent: 'full',
          folding: true,
          renderWhitespace: settings.renderWhitespace,
          overviewRulerBorder: true,
          glyphMargin: true,
          selectionHighlight: true,
          renderLineHighlight: 'all',
          padding: { top: 10, bottom: 10 },
          suggest: {
            showKeywords: true,
            showSnippets: true,
          },
        }}
      />
    </div>
  );
};

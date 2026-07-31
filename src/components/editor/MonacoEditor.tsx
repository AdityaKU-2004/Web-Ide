import React, { useRef } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { Code2, Command, Play, Sparkles } from 'lucide-react';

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
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const activeFile = files.find((f) => f.id === activeFileId);
  const editorRef = useRef<any>(null);

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    // Register custom Python auto-completion or syntax features if needed
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.ES2020,
      allowNonTsExtensions: true,
    });
  };

  if (!activeFile) {
    return (
      <div
        className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none"
        style={{ backgroundColor: theme.colors.bgEditor, color: theme.colors.textPrimary }}
      >
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 max-w-md w-full shadow-2xl backdrop-blur-md flex flex-col items-center gap-4">
          <div className="p-3 rounded-xl bg-sky-500/20 text-sky-400">
            <Code2 size={36} />
          </div>
          <div>
            <h2 className="text-lg font-bold">PyLite IDE</h2>
            <p className="text-xs text-muted-foreground mt-1">
              VS Code inspired Python environment for browser extensions
            </p>
          </div>

          <div className="w-full space-y-2 text-xs font-mono text-left bg-black/30 p-3 rounded-lg border border-white/5">
            <div className="flex justify-between items-center text-muted-foreground">
              <span>Command Palette</span>
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-sky-300">Ctrl+Shift+P</kbd>
            </div>
            <div className="flex justify-between items-center text-muted-foreground">
              <span>Run Code</span>
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-emerald-300">Ctrl+Enter</kbd>
            </div>
            <div className="flex justify-between items-center text-muted-foreground">
              <span>Toggle Sidebar</span>
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-amber-300">Ctrl+B</kbd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="px-3 py-1.5 rounded-md bg-sky-600 hover:bg-sky-500 text-white font-medium text-xs transition-colors flex items-center gap-1.5"
            >
              <Command size={14} />
              <span>Open Commands</span>
            </button>
            <button
              onClick={resetToDemoProject}
              className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 font-medium text-xs transition-colors"
            >
              Restore Weather App
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative h-full w-full overflow-hidden">
      <Editor
        height="100%"
        width="100%"
        language={activeFile.language || 'python'}
        value={activeFile.content || ''}
        theme={theme.monacoTheme}
        onChange={(val) => updateFileContent(activeFile.id, val || '')}
        onMount={handleEditorMount}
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
          padding: { top: 12, bottom: 12 },
          suggest: {
            showKeywords: true,
            showSnippets: true,
          },
        }}
      />
    </div>
  );
};

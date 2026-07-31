import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Trash2, ArrowUpRight } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';

export const MockTerminal: React.FC = () => {
  const {
    terminalEntries,
    addTerminalEntry,
    clearTerminal,
    theme: themeId,
    runCurrentFile,
    installPackage,
    packages,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const [inputValue, setInputValue] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalEntries]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputValue.trim();
    if (!cmd) return;

    // Log user input
    addTerminalEntry({ type: 'input', text: `bash$ ${cmd}` });
    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);
    setInputValue('');

    const parts = cmd.split(' ');
    const mainCmd = parts[0].toLowerCase();

    if (mainCmd === 'help') {
      addTerminalEntry({
        type: 'output',
        text: `Available PyLite Terminal Commands:
  • python <file.py>  : Execute python script in browser engine
  • pip list          : List installed PyPI packages
  • pip install <pkg> : Install python package
  • clear             : Clear terminal screen
  • date              : Display current local time
  • version           : Display PyLite Wasm runtime version
  • ls                : List workspace directory contents
  • help              : Display this assistance menu`,
      });
    } else if (mainCmd === 'clear') {
      clearTerminal();
    } else if (mainCmd === 'date') {
      addTerminalEntry({ type: 'output', text: new Date().toString() });
    } else if (mainCmd === 'version') {
      addTerminalEntry({
        type: 'output',
        text: 'PyLite IDE v1.0.0 (Pyodide 0.25.1 Wasm CPython 3.11.8)',
      });
    } else if (mainCmd === 'ls') {
      addTerminalEntry({
        type: 'output',
        text: 'main.py  api.py  config.py  utils.py  README.md  requirements.txt',
      });
    } else if (mainCmd === 'python') {
      runCurrentFile();
    } else if (mainCmd === 'pip') {
      if (parts[1] === 'list') {
        const installed = packages.filter((p) => p.installed);
        const pkgText = installed
          .map((p) => `${p.name.padEnd(16)} ${p.installedVersion}`)
          .join('\n');
        addTerminalEntry({
          type: 'output',
          text: `Package          Version\n---------------- --------\n${pkgText}`,
        });
      } else if (parts[1] === 'install' && parts[2]) {
        const pkgToInstall = parts[2];
        addTerminalEntry({
          type: 'system',
          text: `[pip] Fetching wheel for '${pkgToInstall}' from PyPI index...`,
        });
        setTimeout(() => {
          installPackage(pkgToInstall);
          addTerminalEntry({
            type: 'success',
            text: `[pip] Successfully installed '${pkgToInstall}'`,
          });
        }, 800);
      } else {
        addTerminalEntry({
          type: 'error',
          text: "pip syntax: 'pip list' or 'pip install <package_name>'",
        });
      }
    } else {
      addTerminalEntry({
        type: 'error',
        text: `bash: command not found: '${cmd}'. Type 'help' for available commands.`,
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      if (commandHistory.length === 0) return;
      const newIdx = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIdx);
      setInputValue(commandHistory[newIdx]);
    } else if (e.key === 'ArrowDown') {
      if (historyIndex === -1) return;
      const newIdx = historyIndex + 1;
      if (newIdx >= commandHistory.length) {
        setHistoryIndex(-1);
        setInputValue('');
      } else {
        setHistoryIndex(newIdx);
        setInputValue(commandHistory[newIdx]);
      }
    }
  };

  return (
    <div className="flex flex-col h-full font-mono text-xs select-text">
      {/* Terminal Toolbar */}
      <div className="flex items-center justify-between px-3 py-1 border-b border-white/5 bg-black/20 text-[10px] text-muted-foreground select-none">
        <div className="flex items-center gap-1.5">
          <Terminal size={13} className="text-emerald-400" />
          <span>Interactive Wasm Shell (bash)</span>
        </div>
        <button
          onClick={clearTerminal}
          className="p-1 rounded hover:bg-white/10 transition-colors flex items-center gap-1"
          title="Clear terminal"
        >
          <Trash2 size={12} />
          <span>Clear</span>
        </button>
      </div>

      {/* Terminal Output Logs */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1 bg-black/40">
        {terminalEntries.map((entry) => {
          let textClass = 'text-muted-foreground';
          if (entry.type === 'input') textClass = 'text-sky-300 font-bold';
          else if (entry.type === 'success') textClass = 'text-emerald-400';
          else if (entry.type === 'error') textClass = 'text-rose-400 font-semibold';
          else if (entry.type === 'system') textClass = 'text-amber-400';

          return (
            <div key={entry.id} className={`whitespace-pre-wrap leading-relaxed ${textClass}`}>
              {entry.text}
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Command Input Bar */}
      <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 p-2 bg-[#1E1E1E] border-t border-[#333333]">
        <span className="text-[#89D185] font-bold select-none pl-1">(pylite-env) user@pylite:~/weather-app$&nbsp;</span>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type python command or 'help'..."
          className="flex-1 bg-transparent text-xs text-[#DCDCAA] focus:outline-none font-mono"
        />
      </form>
    </div>
  );
};

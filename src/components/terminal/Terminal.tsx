import React, { useState, useRef, useEffect } from 'react';
import { useIDEStore } from '../../store/useIDEStore';
import { TerminalHeader } from './TerminalHeader';
import { History } from './History';
import { CommandInput } from './CommandInput';
import { parseAndExecuteCommand } from '../../commands';
import { pythonRuntime } from '../../services/python/Runtime';

export const Terminal: React.FC = () => {
  const {
    terminalEntries,
    addTerminalEntry,
    clearTerminal,
    addToast,
  } = useIDEStore();

  const [terminals, setTerminals] = useState([
    { id: 'term-main', name: '1: bash (pylite-env)' },
    { id: 'term-python', name: '2: python shell' },
  ]);
  const [activeTerminalId, setActiveTerminalId] = useState('term-main');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalEntries]);

  const handleCommandSubmit = (command: string) => {
    const trimmed = command.trim();
    if (!trimmed) return;

    // Save to history
    setCommandHistory((prev) => [...prev, command]);
    setHistoryIndex(-1);

    // Add user input entry
    addTerminalEntry({
      type: 'input',
      text: command,
    });

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    const storeState = useIDEStore.getState();

    if (cmd === 'python' || cmd === 'python3') {
      if (args.length === 0) {
        addTerminalEntry({
          type: 'system',
          text: `Python 3.11.8 (Pyodide Wasm Engine)\nType "help" or run 'python <script.py>'`,
        });
        return;
      }

      const targetFileName = args[0];
      const targetFile = storeState.files.find(
        (f) => f.name.toLowerCase() === targetFileName.toLowerCase() && f.type === 'file'
      );

      if (!targetFile) {
        addTerminalEntry({
          type: 'error',
          text: `python: can't open file '${targetFileName}': No such file in workspace`,
        });
        return;
      }

      // Execute script with Pyodide runtime
      pythonRuntime
        .executeScript(targetFile, storeState.files)
        .then((res) => {
          if (res.stdout) {
            addTerminalEntry({ type: 'output', text: res.stdout });
          }
          if (res.stderr) {
            addTerminalEntry({ type: 'error', text: res.stderr });
          }
          addTerminalEntry({
            type: res.exitCode === 0 ? 'success' : 'error',
            text: `[Process exited with code ${res.exitCode} in ${res.executionTimeMs}ms]`,
          });
        })
        .catch((err) => {
          addTerminalEntry({ type: 'error', text: String(err) });
        });

      return;
    }

    if (cmd === 'pip') {
      const sub = args[0]?.toLowerCase();
      if (sub === 'install') {
        const pkg = args[1];
        if (!pkg) {
          addTerminalEntry({ type: 'error', text: 'pip install: error: missing package name' });
          return;
        }
        addTerminalEntry({ type: 'system', text: `Installing '${pkg}' in Pyodide runtime...` });
        storeState.installPackage(pkg);
        addTerminalEntry({
          type: 'success',
          text: `Successfully installed ${pkg}`,
        });
        return;
      } else if (sub === 'list') {
        const pkgs = storeState.packages.map((p) => `${p.name} (${p.version})`).join('\n');
        addTerminalEntry({
          type: 'output',
          text: `Installed packages:\n${pkgs || 'No custom packages installed'}`,
        });
        return;
      }
    }

    if (cmd === 'cat') {
      const fileName = args[0];
      if (!fileName) {
        addTerminalEntry({ type: 'error', text: 'cat: missing filename' });
        return;
      }
      const targetFile = storeState.files.find(
        (f) => f.name.toLowerCase() === fileName.toLowerCase() && f.type === 'file'
      );
      if (!targetFile) {
        addTerminalEntry({ type: 'error', text: `cat: ${fileName}: No such file in workspace` });
      } else {
        addTerminalEntry({ type: 'output', text: targetFile.content || '(empty file)' });
      }
      return;
    }

    if (cmd === 'ls') {
      const fileNames = storeState.files.map((f) => (f.type === 'folder' ? `${f.name}/` : f.name)).join('  ');
      addTerminalEntry({
        type: 'output',
        text: fileNames || 'workspace is empty',
      });
      return;
    }

    // Fallback to standard command parser
    const result = parseAndExecuteCommand(command, commandHistory);

    if (result.type === 'clear') {
      clearTerminal();
    } else {
      addTerminalEntry({
        type: result.type,
        text: result.text,
      });
    }
  };

  const handleKeyDownHistory = (direction: 'up' | 'down') => {
    if (commandHistory.length === 0) return null;

    let newIdx = historyIndex;
    if (direction === 'up') {
      if (historyIndex === -1) {
        newIdx = commandHistory.length - 1;
      } else if (historyIndex > 0) {
        newIdx = historyIndex - 1;
      }
    } else if (direction === 'down') {
      if (historyIndex !== -1) {
        if (historyIndex < commandHistory.length - 1) {
          newIdx = historyIndex + 1;
        } else {
          newIdx = -1;
        }
      }
    }

    setHistoryIndex(newIdx);
    return newIdx === -1 ? '' : commandHistory[newIdx];
  };

  const handleCopyAll = () => {
    const text = terminalEntries.map((e) => e.text).join('\n');
    navigator.clipboard.writeText(text);
    addToast({
      type: 'info',
      title: 'Terminal Copied',
      message: 'Terminal output copied to clipboard',
    });
  };

  const handleNewTerminal = () => {
    const id = `term-${Date.now()}`;
    const name = `${terminals.length + 1}: bash`;
    setTerminals([...terminals, { id, name }]);
    setActiveTerminalId(id);
  };

  const handleCloseTerminal = (id: string) => {
    const filtered = terminals.filter((t) => t.id !== id);
    setTerminals(filtered);
    if (activeTerminalId === id && filtered.length > 0) {
      setActiveTerminalId(filtered[0].id);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#1E1E1E] text-[#D4D4D4]">
      <TerminalHeader
        terminals={terminals}
        activeTerminalId={activeTerminalId}
        onSelectTerminal={setActiveTerminalId}
        onNewTerminal={handleNewTerminal}
        onCloseTerminal={handleCloseTerminal}
        onClear={clearTerminal}
        onCopyAll={handleCopyAll}
      />

      <div className="flex-1 overflow-y-auto p-3 font-mono text-xs">
        <History entries={terminalEntries} />
        <CommandInput
          onSubmit={handleCommandSubmit}
          onKeyDownHistory={handleKeyDownHistory}
        />
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

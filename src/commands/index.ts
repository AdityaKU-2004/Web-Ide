import { handleHelpCommand } from './help';
import { handleClearCommand } from './clear';
import { handleEchoCommand } from './echo';
import { handlePythonCommand } from './python';
import { handleDateCommand } from './date';
import { handleHistoryCommand } from './history';
import { handleUnknownCommand } from './unknown';

export function parseAndExecuteCommand(
  input: string,
  commandHistory: string[] = []
): { type: 'output' | 'system' | 'error' | 'clear'; text: string } {
  const trimmed = input.trim();
  if (!trimmed) return { type: 'output', text: '' };

  const parts = trimmed.split(/\s+/);
  const command = parts[0].toLowerCase();
  const args = parts.slice(1);

  switch (command) {
    case 'help':
      return { type: 'output', text: handleHelpCommand() };
    case 'clear':
      return { type: 'clear', text: handleClearCommand() };
    case 'echo':
      return { type: 'output', text: handleEchoCommand(args) };
    case 'python':
    case 'python3':
      return { type: 'output', text: handlePythonCommand(args) };
    case 'date':
      return { type: 'output', text: handleDateCommand() };
    case 'history':
      return { type: 'output', text: handleHistoryCommand(commandHistory) };
    case 'pwd':
      return { type: 'output', text: '/home/user/workspace/weather-app' };
    case 'whoami':
      return { type: 'output', text: 'pylite-developer' };
    case 'version':
      return { type: 'output', text: 'PyLite IDE v1.0.0 (Python 3.11.8 Wasm Mock Shell)' };
    case 'ls':
      return {
        type: 'output',
        text: 'main.py  api.py  utils.py  config.py  README.md  data/  tests/',
      };
    case 'pip':
      if (args[0] === 'install') {
        const pkg = args[1] || 'requests';
        return {
          type: 'output',
          text: `Collecting ${pkg}\n  Downloading ${pkg}-2.31.0-py3-none-any.whl (62 kB)\nInstalling collected packages: ${pkg}\nSuccessfully installed ${pkg}-2.31.0`,
        };
      }
      return { type: 'output', text: 'pip 23.2.1 from /usr/lib/python3.11/site-packages/pip (python 3.11)' };
    default:
      return { type: 'error', text: handleUnknownCommand(command) };
  }
}

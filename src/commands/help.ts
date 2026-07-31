export function handleHelpCommand(): string {
  return `PyLite IDE Command Shell (Mock Wasm Terminal)
Available commands:
  help              Display this help message
  clear             Clear the terminal screen
  echo <text>       Print text to the terminal
  python <file.py>  Run a Python script
  pip install <pkg> Install a Python package (mock)
  ls                List workspace directory files
  pwd               Print working directory
  cd <dir>          Change directory
  date              Print current date and time
  whoami            Print current user
  history           Show command history
  version           Print Python and IDE version
  exit              Close active terminal session`;
}

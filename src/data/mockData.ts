import { CodeSnippet, DiagnosticProblem, FileNode, OutlineSymbol, PythonPackage, ScopeVariable } from '../types';

export const INITIAL_FILES: FileNode[] = [
  {
    id: 'file-main-py',
    name: 'main.py',
    path: '/main.py',
    type: 'file',
    language: 'python',
    content: `"""
Python Application Entry Point
"""

def main():
    print("Hello from Python IDE!")

if __name__ == "__main__":
    main()
`,
  },
];

export const MOCK_PACKAGES: PythonPackage[] = [];

export const MOCK_SNIPPETS: CodeSnippet[] = [
  {
    id: 'snip-if-main',
    title: 'Main Entry Guard',
    description: 'Standard Python script entry point guard',
    category: 'control_flow',
    code: `def main():
    print("Application entry point initialized.")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: 'snip-try-except',
    title: 'Try / Except Error Handling',
    description: 'Robust error handling block with cleanup finally statement',
    category: 'control_flow',
    code: `try:
    pass
except Exception as e:
    print(f"Error occurred: {e}")
finally:
    print("Cleanup completed.")
`,
  },
  {
    id: 'snip-decorator',
    title: 'Execution Time Decorator',
    description: 'Function timing decorator measuring runtime performance',
    category: 'utilities',
    code: `import time
from functools import wraps

def time_it(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = (time.perf_counter() - start) * 1000
        print(f"[{func.__name__}] Executed in {elapsed:.2f} ms")
        return result
    return wrapper
`,
  },
];

export const INITIAL_DIAGNOSTICS: DiagnosticProblem[] = [];

export const INITIAL_OUTLINE: OutlineSymbol[] = [];

export const INITIAL_SCOPE_VARIABLES: ScopeVariable[] = [];

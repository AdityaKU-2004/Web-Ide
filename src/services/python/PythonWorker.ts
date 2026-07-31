/**
 * Pyodide Web Worker Code Source
 * Generated dynamically or loaded as Blob URL for Worker instantiation
 */

export const PYTHON_WORKER_SCRIPT = `
let pyodide = null;
let isReady = false;

self.onmessage = async function(e) {
  const { id, type, payload } = e.data;

  try {
    if (type === 'INIT') {
      if (!isReady) {
        self.postMessage({ id, type: 'STATUS', status: 'LOADING', progress: 'Loading Pyodide WebAssembly runtime...' });
        
        try {
          importScripts("https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js");
          pyodide = await loadPyodide({
            indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/",
            stdout: (text) => {
              self.postMessage({ type: 'STDOUT', text });
            },
            stderr: (text) => {
              self.postMessage({ type: 'STDERR', text });
            }
          });

          // Mount workspace directory
          pyodide.FS.mkdir('/workspace');
          pyodide.FS.chdir('/workspace');
          
          await pyodide.runPythonAsync(\`
import sys
import os
if '/workspace' not in sys.path:
    sys.path.insert(0, '/workspace')
\`);

          isReady = true;
          self.postMessage({ id, type: 'INIT_SUCCESS', version: pyodide.version });
        } catch (err) {
          self.postMessage({ id, type: 'INIT_ERROR', error: err.toString() });
        }
      } else {
        self.postMessage({ id, type: 'INIT_SUCCESS', version: pyodide.version });
      }
    } else if (type === 'RUN') {
      if (!isReady || !pyodide) {
        throw new Error("Pyodide runtime is not ready yet.");
      }

      const { code, filename, vfs } = payload;
      const startTime = performance.now();

      // Synchronize virtual filesystem in Pyodide MEMFS
      if (vfs) {
        for (const [path, content] of Object.entries(vfs)) {
          try {
            const parts = path.split('/').filter(Boolean);
            let cur = '';
            for (let i = 0; i < parts.length - 1; i++) {
              cur += '/' + parts[i];
              try { pyodide.FS.mkdir(cur); } catch (e) {}
            }
            pyodide.FS.writeFile(path, content, { encoding: 'utf8' });
          } catch (e) {
            // Ignore existing dir errors
          }
        }
      }

      // Execute Python code
      try {
        await pyodide.runPythonAsync(code);
        const duration = Math.round(performance.now() - startTime);
        self.postMessage({
          id,
          type: 'RUN_SUCCESS',
          executionTimeMs: duration,
          memoryUsedMb: Number((performance.memory ? performance.memory.usedJSHeapSize / (1024 * 1024) : 18.5).toFixed(1))
        });
      } catch (execErr) {
        const duration = Math.round(performance.now() - startTime);
        self.postMessage({
          id,
          type: 'RUN_ERROR',
          error: execErr.toString(),
          executionTimeMs: duration
        });
      }
    } else if (type === 'INSTALL_PACKAGE') {
      if (!isReady || !pyodide) {
        throw new Error("Pyodide is not ready.");
      }
      const { packageName } = payload;
      await pyodide.loadPackage('micropip');
      const micropip = pyodide.pyimport('micropip');
      await micropip.install(packageName);
      self.postMessage({ id, type: 'PACKAGE_SUCCESS', packageName });
    }
  } catch (globalErr) {
    self.postMessage({ id, type: 'ERROR', error: globalErr.toString() });
  }
};
`;

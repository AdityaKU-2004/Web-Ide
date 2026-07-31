import { pyodideService } from './PyodideService';
import { virtualFilesystemSync } from './Filesystem';
import { FileNode, ExecutionResult } from '../../types';

export class PythonRuntimeManager {
  public async executeScript(
    activeFile: FileNode,
    allFiles: FileNode[]
  ): Promise<ExecutionResult> {
    await pyodideService.initialize();

    const vfs = virtualFilesystemSync.prepareFilesystemMap(allFiles);
    const code = activeFile.content || '';

    return pyodideService.runPython(code, activeFile.name, vfs);
  }

  public getStatus() {
    return pyodideService.getStatus();
  }

  public getPythonVersion() {
    return pyodideService.getPythonVersion();
  }

  public stop() {
    pyodideService.terminate();
  }
}

export const pythonRuntime = new PythonRuntimeManager();

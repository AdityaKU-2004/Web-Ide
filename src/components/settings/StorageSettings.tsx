import React from 'react';
import { Database, Download, Upload, RotateCcw, Trash2 } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

export const StorageSettings: React.FC = () => {
  const { files, resetToDemoProject, addToast } = useIDEStore();

  const fileCount = files.filter((f) => f.type === 'file').length;
  const folderCount = files.filter((f) => f.type === 'folder').length;
  const totalBytes = files.reduce((acc, f) => acc + (f.content?.length || 0), 0);

  const handleExportWorkspace = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(files, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'pylite_workspace.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addToast({
      type: 'success',
      title: 'Workspace Exported',
      message: 'Downloaded pylite_workspace.json file',
    });
  };

  return (
    <div className="space-y-4">
      {/* IndexedDB Status Card */}
      <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-3">
        <div className="flex items-center space-x-2 text-sky-400 font-semibold text-xs">
          <Database className="w-4 h-4" />
          <span>IndexedDB Persistence (`PyLiteIDEDB`)</span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          PyLite IDE stores all project files, tabs, diagnostics, and preferences locally in your browser's IndexedDB engine. Your code is preserved across page refreshes and browser sessions.
        </p>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-700/50 text-xs">
          <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
            <div className="text-slate-400 text-[10px]">Total Files</div>
            <div className="text-sky-300 font-bold text-sm">{fileCount}</div>
          </div>
          <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
            <div className="text-slate-400 text-[10px]">Folders</div>
            <div className="text-sky-300 font-bold text-sm">{folderCount}</div>
          </div>
          <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
            <div className="text-slate-400 text-[10px]">Stored Size</div>
            <div className="text-sky-300 font-bold text-sm font-mono">{(totalBytes / 1024).toFixed(1)} KB</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleExportWorkspace}
          className="flex items-center justify-center space-x-2 p-2.5 rounded-xl bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 font-semibold text-xs transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Export Workspace JSON</span>
        </button>

        <button
          onClick={() => {
            resetToDemoProject();
          }}
          className="flex items-center justify-center space-x-2 p-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 font-semibold text-xs transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Demo Files</span>
        </button>
      </div>
    </div>
  );
};

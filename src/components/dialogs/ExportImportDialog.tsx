import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Upload, X, FileJson, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { saveAllFilesToDB, saveSettingToDB } from '../../services/db';

export const ExportImportDialog: React.FC = () => {
  const {
    exportImportDialogOpen,
    setExportImportDialogOpen,
    files,
    settings,
    setFiles,
    updateSettings,
    addToast,
  } = useIDEStore();

  const [importJsonText, setImportJsonText] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!exportImportDialogOpen) return null;

  const handleExport = () => {
    const exportData = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      appName: 'PyLite IDE Workspace',
      files,
      settings,
    };

    const jsonStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pylite-workspace-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);

    addToast({
      type: 'success',
      title: 'Workspace Exported',
      message: 'Successfully exported PyLite workspace backup JSON.',
    });
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setImportJsonText(content);
      validateAndApplyJson(content);
    };
    reader.readAsText(file);
  };

  const validateAndApplyJson = (text: string) => {
    try {
      setValidationError(null);
      const parsed = JSON.parse(text);

      if (!parsed || typeof parsed !== 'object') {
        throw new Error('Invalid JSON format');
      }

      if (!Array.isArray(parsed.files)) {
        throw new Error('Missing or invalid "files" array in workspace JSON.');
      }

      // Restore Files
      setFiles(parsed.files);
      saveAllFilesToDB(parsed.files);

      // Restore Settings if present
      if (parsed.settings) {
        updateSettings(parsed.settings);
        saveSettingToDB('settings', parsed.settings);
      }

      addToast({
        type: 'success',
        title: 'Workspace Imported',
        message: `Restored ${parsed.files.length} project files successfully.`,
      });

      setExportImportDialogOpen(false);
    } catch (err) {
      setValidationError(err instanceof Error ? err.message : 'Failed to parse JSON file.');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-100 font-sans"
        >
          {/* Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-sky-500/20 text-sky-400 rounded-lg">
                <FileJson className="w-5 h-5" />
              </div>
              <h2 className="font-semibold text-sm">Import / Export Workspace</h2>
            </div>
            <button
              onClick={() => setExportImportDialogOpen(false)}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            {/* Export Section */}
            <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-xs text-slate-200">Export Backup</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Download complete project workspace ({files.length} files) and editor configuration.
                  </p>
                </div>
                <button
                  onClick={handleExport}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-medium transition-colors shadow-md"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export JSON</span>
                </button>
              </div>
            </div>

            {/* Import Section */}
            <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl space-y-3">
              <h3 className="font-semibold text-xs text-slate-200">Import Workspace</h3>
              <p className="text-[11px] text-slate-400">
                Select or drop a PyLite workspace JSON backup file to overwrite current workspace.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImportFileChange}
                className="hidden"
              />

              <div
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-800 hover:border-sky-500/50 rounded-xl cursor-pointer bg-slate-900/40 hover:bg-slate-900/80 transition-all text-center group"
              >
                <Upload className="w-8 h-8 text-slate-500 group-hover:text-sky-400 transition-colors mb-2" />
                <span className="text-xs font-medium text-slate-300">
                  Click to browse JSON workspace backup
                </span>
                <span className="text-[10px] text-slate-500 mt-1">Supports PyLite .json format</span>
              </div>

              {validationError && (
                <div className="flex items-center space-x-2 p-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-lg text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => setExportImportDialogOpen(false)}
              className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

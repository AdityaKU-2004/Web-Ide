import React, { useState, useEffect } from 'react';
import {
  Terminal,
  ExternalLink,
  Play,
  FileCode,
  Folder,
  HardDrive,
  Cpu,
  Sun,
  Moon,
  Plus,
} from 'lucide-react';
import { runtimeService } from '../../src/services/browser/runtimeService';
import { storageService } from '../../src/services/browser/storageService';

export const ExtensionPopup: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [storageMb, setStorageMb] = useState<string>('0.0');
  const [recentFiles, setRecentFiles] = useState<Array<{ name: string; path: string }>>([
    { name: 'main.py', path: '/workspace/main.py' },
    { name: 'weather_sim.py', path: '/workspace/weather_sim.py' },
    { name: 'data_processor.py', path: '/workspace/data_processor.py' },
  ]);

  useEffect(() => {
    runtimeService.getStorageUsage().then((res) => {
      setStorageMb(res.usedMb);
    });
  }, []);

  const handleOpenIDE = () => {
    runtimeService.openIDEInNewTab();
  };

  return (
    <div className="w-[380px] h-[580px] bg-slate-950 text-slate-100 flex flex-col font-sans select-none overflow-hidden border border-slate-800 shadow-2xl">
      {/* Header */}
      <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-gradient-to-tr from-sky-600 to-indigo-600 rounded-lg shadow-md text-white">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-wide text-slate-100 flex items-center space-x-1.5">
              <span>PyLite IDE</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-400 border border-sky-500/30">
                v1.0
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">Offline Python WebAssembly Extension</p>
          </div>
        </div>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-400" />}
        </button>
      </div>

      {/* Main Action Bar */}
      <div className="p-4 bg-slate-900/50 border-b border-slate-800/80 flex space-x-2">
        <button
          onClick={handleOpenIDE}
          className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-sky-600/20 transition-all"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open Full IDE</span>
        </button>
        <button
          onClick={handleOpenIDE}
          className="flex items-center justify-center p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 text-xs transition-colors"
          title="New Project"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Body Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans">
        {/* Quick Runtime Status Card */}
        <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center space-x-1.5">
              <Cpu className="w-3.5 h-3.5 text-sky-400" />
              <span>Python Runtime</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 text-emerald-400 text-[11px] font-medium bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Pyodide 3.11</span>
            </span>
          </div>
          <div className="text-[11px] text-slate-400 flex justify-between pt-1 border-t border-slate-800/60">
            <span>Offline Capability:</span>
            <span className="text-slate-200 font-medium">100% Ready</span>
          </div>
        </div>

        {/* Recent Files */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1 font-medium">
            <span className="flex items-center space-x-1.5">
              <Folder className="w-3.5 h-3.5 text-indigo-400" />
              <span>Recent Files</span>
            </span>
            <button onClick={handleOpenIDE} className="text-[11px] text-sky-400 hover:underline">
              View All
            </button>
          </div>
          <div className="space-y-1">
            {recentFiles.map((file) => (
              <div
                key={file.path}
                onClick={handleOpenIDE}
                className="group flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800/80 cursor-pointer transition-colors"
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <FileCode className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="text-xs font-mono text-slate-200 truncate">{file.name}</span>
                </div>
                <Play className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Storage Usage */}
        <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center space-x-1.5">
              <HardDrive className="w-3.5 h-3.5 text-purple-400" />
              <span>Extension Storage</span>
            </span>
            <span className="text-[11px] font-mono text-slate-300">{storageMb} MB Used</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-sky-500 to-purple-500 h-full w-[24%]" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span>PyLite Extension Mode</span>
        <button onClick={handleOpenIDE} className="hover:text-slate-200 transition-colors">
          Settings & Shortcuts
        </button>
      </div>
    </div>
  );
};

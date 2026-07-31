import React, { useState, useEffect } from 'react';
import {
  GitBranch,
  AlertTriangle,
  Cpu,
  WifiOff,
  Package,
  Terminal,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { pyodideService, RuntimeStatus } from '../../services/python/PyodideService';

export const StatusBar: React.FC = () => {
  const { problems, isExecuting, settings, toggleBottomPanel, packages } = useIDEStore();
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus>('READY');

  useEffect(() => {
    const unbind = pyodideService.registerHandler({
      onStatusChange: (s) => setRuntimeStatus(s),
    });
    return unbind;
  }, []);

  const errorCount = problems.filter((p) => p.severity === 'error').length;
  const warningCount = problems.filter((p) => p.severity === 'warning').length;
  const installedPkgCount = packages.filter((p) => p.installed).length;

  return (
    <footer className="h-6.5 bg-[#007ACC] text-white flex items-center px-3 justify-between text-[11px] select-none shrink-0 z-30 font-sans border-t border-sky-600/40">
      {/* Left Items */}
      <div className="flex items-center gap-4">
        {/* Git Branch */}
        <div className="flex items-center gap-1 hover:opacity-80 cursor-pointer">
          <GitBranch size={13} />
          <span>main*</span>
        </div>

        {/* Diagnostic Problems Count */}
        <button
          onClick={toggleBottomPanel}
          className="flex items-center gap-1 hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors"
        >
          <AlertTriangle size={12} />
          <span>{errorCount} Errors, {warningCount} Warnings</span>
        </button>

        {/* Execution / Runtime Status indicator */}
        {isExecuting ? (
          <div className="flex items-center gap-1.5 text-white font-semibold animate-pulse bg-sky-700/60 px-2 py-0.5 rounded">
            <span className="w-2 h-2 rounded-full bg-amber-300" />
            <span>Executing Python...</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors">
            <Terminal size={12} />
            <span>Pyodide Wasm Ready</span>
          </div>
        )}
      </div>

      {/* Right Items */}
      <div className="flex items-center gap-4">
        <span className="hidden md:inline">Spaces: {settings.tabSize}</span>
        <span className="hidden lg:inline">UTF-8</span>

        {/* Packages Badge */}
        <div className="hidden sm:flex items-center gap-1 opacity-90" title="Installed Python Packages">
          <Package size={12} />
          <span>{installedPkgCount} pkgs</span>
        </div>

        {/* Offline Badge */}
        <div className="flex items-center gap-1 text-emerald-200" title="Offline Native WebAssembly Mode">
          <WifiOff size={12} />
          <span className="hidden sm:inline">Offline</span>
        </div>

        {/* Python Interpreter */}
        <div className="flex items-center gap-1.5 font-medium bg-sky-800/80 px-2 py-0.5 rounded">
          <span>Python 3.11.8</span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
        </div>

        {/* Memory Badge */}
        <div className="hidden xl:flex items-center gap-1 opacity-90">
          <Cpu size={12} />
          <span>18.4 MB</span>
        </div>
      </div>
    </footer>
  );
};

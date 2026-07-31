import React from 'react';
import { Terminal, Shield, Code, Cpu, ExternalLink } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-sky-900/40 to-indigo-900/40 border border-sky-500/30 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
          <Terminal className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-base font-bold text-white tracking-wide">PyLite IDE</h2>
          <p className="text-xs text-sky-300">Browser-Based Lightweight Python IDE Engine</p>
          <span className="inline-block text-[10px] font-mono px-2 py-0.5 mt-1 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40">
            v1.0.0 (Wasm Ready)
          </span>
        </div>
      </div>

      {/* Details Table */}
      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50">
          <span className="text-slate-400 flex items-center gap-2"><Code className="w-3.5 h-3.5" /> Frontend Runtime</span>
          <span className="font-mono text-slate-200">React 19 + TypeScript + Vite</span>
        </div>
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50">
          <span className="text-slate-400 flex items-center gap-2"><Cpu className="w-3.5 h-3.5" /> Code Editor</span>
          <span className="font-mono text-slate-200">Monaco Editor v0.52.2</span>
        </div>
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50">
          <span className="text-slate-400 flex items-center gap-2"><Shield className="w-3.5 h-3.5" /> License</span>
          <span className="font-mono text-slate-200">MIT Open Source</span>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400">
        PyLite IDE provides an offline-capable, VS Code inspired Python development environment running smoothly inside standard modern Web browsers.
      </div>
    </div>
  );
};

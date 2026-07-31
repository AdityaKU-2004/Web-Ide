import React from 'react';
import { Play, CheckCircle2, AlertCircle, Clock, Cpu, Trash2 } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

export const OutputPanel: React.FC = () => {
  const { outputs, clearOutputs, isExecuting } = useIDEStore();

  return (
    <div className="flex flex-col h-full text-xs font-mono select-text">
      {/* Output Toolbar */}
      <div className="flex items-center justify-between px-3 py-1 border-b border-white/5 bg-black/20 text-[10px] text-muted-foreground select-none">
        <div className="flex items-center gap-2">
          <Play size={13} className="text-sky-400" />
          <span>Python Execution Output Logs</span>
          {isExecuting && (
            <span className="flex items-center gap-1 text-emerald-400 font-sans font-bold animate-pulse">
              ● Running...
            </span>
          )}
        </div>
        <button
          onClick={clearOutputs}
          className="p-1 rounded hover:bg-white/10 transition-colors flex items-center gap-1"
          title="Clear outputs"
        >
          <Trash2 size={12} />
          <span>Clear Logs</span>
        </button>
      </div>

      {/* Logs Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4 bg-black/40">
        {outputs.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground font-sans">
            <p>No execution outputs yet.</p>
            <p className="text-[11px] mt-1 opacity-70">
              Click <strong className="text-emerald-400">Run (Ctrl+Enter)</strong> at the top to execute your script.
            </p>
          </div>
        ) : (
          outputs.map((out, idx) => (
            <div key={idx} className="p-3 rounded-lg border border-white/10 bg-white/5 space-y-2">
              {/* Output Metadata Header */}
              <div className="flex flex-wrap items-center justify-between text-[10px] font-sans border-b border-white/5 pb-2 text-muted-foreground gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 size={13} />
                    Exit Code: {out.exitCode}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {out.executionTimeMs} ms
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Cpu size={12} />
                    {out.memoryUsedMb} MB
                  </span>
                </div>
                <span className="font-mono text-[9px]">{out.timestamp}</span>
              </div>

              {/* Standard Output */}
              {out.stdout && (
                <pre className="text-emerald-300 font-mono text-xs whitespace-pre-wrap leading-relaxed">
                  {out.stdout}
                </pre>
              )}

              {/* Standard Error */}
              {out.stderr && (
                <pre className="text-rose-400 font-mono text-xs whitespace-pre-wrap leading-relaxed">
                  {out.stderr}
                </pre>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

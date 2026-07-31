import React from 'react';
import { AlertCircle, AlertTriangle, Info, FileCode2 } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

export const ProblemsPanel: React.FC = () => {
  const { problems, openFileInTab } = useIDEStore();

  return (
    <div className="flex flex-col h-full text-xs font-mono select-text">
      <div className="flex items-center justify-between px-3 py-1 border-b border-white/5 bg-black/20 text-[10px] text-muted-foreground select-none">
        <div className="flex items-center gap-2">
          <AlertCircle size={13} className="text-amber-400" />
          <span>Linter & Static Analysis Diagnostics ({problems.length})</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 bg-black/40">
        {problems.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground font-sans">
            No problems or linting diagnostics detected.
          </div>
        ) : (
          problems.map((prob) => {
            let Icon = AlertTriangle;
            let iconColor = 'text-amber-400';
            if (prob.severity === 'error') {
              Icon = AlertCircle;
              iconColor = 'text-rose-400';
            } else if (prob.severity === 'info') {
              Icon = Info;
              iconColor = 'text-sky-400';
            }

            return (
              <div
                key={prob.id}
                onClick={() => openFileInTab(prob.fileId)}
                className="flex items-center justify-between p-2 rounded hover:bg-white/10 cursor-pointer border border-white/5 transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0 pr-2">
                  <Icon size={14} className={`${iconColor} shrink-0`} />
                  <span className="truncate text-muted-foreground">{prob.message}</span>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-sky-400 shrink-0 font-sans">
                  <FileCode2 size={12} />
                  <span>{prob.fileName}</span>
                  <span className="font-mono text-amber-300">
                    [{prob.line}:{prob.column}]
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

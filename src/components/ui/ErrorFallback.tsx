import React from 'react';
import { AlertOctagon, RefreshCw, RotateCcw, Bug } from 'lucide-react';

interface ErrorFallbackProps {
  error: Error | null;
  resetErrorBoundary?: () => void;
  title?: string;
  description?: string;
}

export const ErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  resetErrorBoundary,
  title = 'Something went wrong',
  description = 'PyLite IDE encountered an unexpected rendering error.',
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-8 bg-slate-950 text-slate-100 font-sans border border-rose-500/20 rounded-xl m-auto max-w-xl">
      <div className="p-3.5 rounded-full bg-rose-500/20 text-rose-400 mb-4 border border-rose-500/30">
        <AlertOctagon className="w-8 h-8" />
      </div>
      <h2 className="text-lg font-bold text-slate-100 tracking-tight">{title}</h2>
      <p className="text-xs text-slate-400 mt-1 text-center max-w-sm">{description}</p>

      {error && (
        <div className="w-full mt-4 bg-slate-900/90 border border-slate-800 rounded-lg p-3 max-h-40 overflow-y-auto text-[11px] font-mono text-rose-300 leading-relaxed break-words">
          {error.toString()}
        </div>
      )}

      <div className="flex items-center space-x-3 mt-6">
        {resetErrorBoundary && (
          <button
            onClick={resetErrorBoundary}
            className="flex items-center space-x-2 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-lg transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
        )}
        <button
          onClick={() => window.location.reload()}
          className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reload Window</span>
        </button>
        <button
          onClick={() => {
            console.error('User reported error:', error);
            alert('Error details copied to console log for reporting.');
          }}
          className="flex items-center space-x-1.5 px-3 py-2 text-slate-400 hover:text-slate-200 text-xs font-medium transition-colors"
        >
          <Bug className="w-3.5 h-3.5" />
          <span>Report</span>
        </button>
      </div>
    </div>
  );
};

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, RotateCcw } from 'lucide-react';
import { ToastNotification } from '../../types';
import { ToastIcon } from './ToastIcon';
import { ToastProgress } from './ToastProgress';

interface ToastProps {
  toast: ToastNotification;
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  const duration = toast.duration ?? (toast.type === 'loading' ? 0 : 3500);

  useEffect(() => {
    if (toast.persistent || toast.type === 'loading' || duration <= 0) return;

    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, duration);

    return () => clearTimeout(timer);
  }, [toast.id, toast.persistent, toast.type, duration, onDismiss]);

  const borders = {
    success: 'border-emerald-500/30 bg-emerald-950/90 text-emerald-100',
    error: 'border-rose-500/30 bg-rose-950/90 text-rose-100',
    warning: 'border-amber-500/30 bg-amber-950/90 text-amber-100',
    info: 'border-sky-500/30 bg-sky-950/90 text-sky-100',
    loading: 'border-indigo-500/30 bg-indigo-950/90 text-indigo-100',
  };

  return (
    <motion.div
      layout
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
      className={`relative flex items-start space-x-3 p-3.5 rounded-xl border shadow-2xl backdrop-blur-xl w-84 text-slate-100 overflow-hidden ${
        borders[toast.type] || borders.info
      }`}
    >
      <ToastIcon type={toast.type} />
      <div className="flex-1 min-w-0 pr-1 space-y-0.5">
        <div className="font-semibold text-xs tracking-wide truncate">{toast.title}</div>
        {toast.message && <div className="text-[11px] text-slate-300 leading-snug break-words">{toast.message}</div>}
        {toast.onUndo && (
          <button
            onClick={() => {
              toast.onUndo?.();
              onDismiss(toast.id);
            }}
            className="mt-1.5 inline-flex items-center space-x-1.5 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[11px] font-medium text-slate-100 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{toast.undoLabel || 'Undo'}</span>
          </button>
        )}
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        aria-label="Close notification"
        className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-slate-200 transition-colors shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <ToastProgress duration={duration} persistent={toast.persistent} />
    </motion.div>
  );
};

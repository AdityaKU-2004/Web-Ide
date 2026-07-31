import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast, theme: themeId } = useIDEStore();
  const theme = THEMES[themeId] || THEMES['vs-dark'];

  return (
    <div className="fixed bottom-10 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = Info;
          let iconColor = 'text-blue-400';
          let borderAccent = 'border-blue-500/50';

          if (toast.type === 'success') {
            Icon = CheckCircle;
            iconColor = 'text-emerald-400';
            borderAccent = 'border-emerald-500/50';
          } else if (toast.type === 'warning') {
            Icon = AlertTriangle;
            iconColor = 'text-amber-400';
            borderAccent = 'border-amber-500/50';
          } else if (toast.type === 'error') {
            Icon = AlertCircle;
            iconColor = 'text-rose-400';
            borderAccent = 'border-rose-500/50';
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto flex items-start gap-3 p-3 rounded-lg border shadow-xl backdrop-blur-md"
              style={{
                backgroundColor: theme.colors.bgHeader,
                borderColor: theme.colors.border,
                color: theme.colors.textPrimary,
              }}
            >
              <div className={`mt-0.5 shrink-0 ${iconColor}`}>
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0 pr-2">
                <p className="text-xs font-semibold leading-snug">{toast.title}</p>
                {toast.message && (
                  <p
                    className="text-[11px] mt-0.5 line-clamp-2 leading-relaxed"
                    style={{ color: theme.colors.textSecondary }}
                  >
                    {toast.message}
                  </p>
                )}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 p-1 rounded hover:bg-white/10 transition-colors"
                style={{ color: theme.colors.textMuted }}
                title="Dismiss"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

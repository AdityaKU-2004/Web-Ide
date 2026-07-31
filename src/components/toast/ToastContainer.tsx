import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useIDEStore } from '../../store/useIDEStore';
import { Toast } from './Toast';

const MAX_VISIBLE_TOASTS = 5;

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useIDEStore();
  const visibleToasts = toasts.slice(-MAX_VISIBLE_TOASTS);

  return (
    <div
      aria-label="Notifications"
      className="fixed bottom-8 right-6 z-50 flex flex-col space-y-2 pointer-events-auto"
    >
      <AnimatePresence mode="popLayout">
        {visibleToasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
};

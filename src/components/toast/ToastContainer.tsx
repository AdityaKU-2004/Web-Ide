import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useIDEStore } from '../../store/useIDEStore';
import { ToastItem } from './ToastItem';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useIDEStore();

  return (
    <div className="fixed bottom-8 right-6 z-50 flex flex-col space-y-2 pointer-events-auto">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
};

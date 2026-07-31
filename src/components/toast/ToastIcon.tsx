import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, Loader2 } from 'lucide-react';
import { ToastNotification } from '../../types';

interface ToastIconProps {
  type: ToastNotification['type'];
}

export const ToastIcon: React.FC<ToastIconProps> = ({ type }) => {
  switch (type) {
    case 'success':
      return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
    case 'error':
      return <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />;
    case 'loading':
      return <Loader2 className="w-5 h-5 text-sky-400 animate-spin shrink-0" />;
    case 'info':
    default:
      return <Info className="w-5 h-5 text-sky-400 shrink-0" />;
  }
};

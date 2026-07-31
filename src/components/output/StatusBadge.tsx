import React from 'react';
import { CheckCircle2, AlertOctagon, AlertTriangle, Clock, Cpu } from 'lucide-react';

interface StatusBadgeProps {
  type: 'success' | 'error' | 'warning' | 'info';
  label: string;
  subLabel?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ type, label, subLabel }) => {
  const getColors = () => {
    switch (type) {
      case 'success':
        return 'bg-[#1E3A29] text-[#89D185] border-[#2A5C3B]';
      case 'error':
        return 'bg-[#3B1E1E] text-[#F44747] border-[#6E2A2A]';
      case 'warning':
        return 'bg-[#3B301E] text-[#CCA700] border-[#6E5A2A]';
      default:
        return 'bg-[#1E2E3B] text-[#569CD6] border-[#2A486E]';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={12} />;
      case 'error':
        return <AlertOctagon size={12} />;
      case 'warning':
        return <AlertTriangle size={12} />;
      default:
        return <Clock size={12} />;
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[11px] font-mono font-medium ${getColors()}`}
    >
      {getIcon()}
      <span>{label}</span>
      {subLabel && <span className="opacity-75">({subLabel})</span>}
    </span>
  );
};

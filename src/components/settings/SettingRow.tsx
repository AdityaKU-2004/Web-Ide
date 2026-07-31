import React from 'react';

interface SettingRowProps {
  title: string;
  description?: string;
  badge?: string;
  children: React.ReactNode;
}

export const SettingRow: React.FC<SettingRowProps> = ({
  title,
  description,
  badge,
  children,
}) => {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/70 transition-colors">
      <div className="pr-4 space-y-0.5">
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-slate-200 text-xs">{title}</span>
          {badge && (
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 font-mono border border-sky-500/30">
              {badge}
            </span>
          )}
        </div>
        {description && <p className="text-[11px] text-slate-400">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
};

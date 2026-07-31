import React from 'react';

interface CommandGroupProps {
  title: string;
  children: React.ReactNode;
}

export const CommandGroup: React.FC<CommandGroupProps> = ({ title, children }) => {
  return (
    <div className="mb-3">
      <div className="px-3 py-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase bg-slate-900/60 sticky top-0 z-10 backdrop-blur-md">
        {title}
      </div>
      <div className="mt-1 space-y-0.5">{children}</div>
    </div>
  );
};

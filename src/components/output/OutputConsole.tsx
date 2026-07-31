import React from 'react';
import { useIDEStore } from '../../store/useIDEStore';
import { OutputToolbar } from './OutputToolbar';
import { ExecutionList } from './ExecutionList';

export const OutputConsole: React.FC = () => {
  const { outputs, clearOutputs } = useIDEStore();

  return (
    <div className="flex flex-col h-full bg-[#1E1E1E]">
      <OutputToolbar onClear={clearOutputs} />
      <div className="flex-1 overflow-hidden">
        <ExecutionList outputs={outputs} />
      </div>
    </div>
  );
};

import React from 'react';
import { ExecutionResult } from '../../types';
import { ExecutionCard } from './ExecutionCard';
import { Terminal } from 'lucide-react';

interface ExecutionListProps {
  outputs: ExecutionResult[];
}

export const ExecutionList: React.FC<ExecutionListProps> = ({ outputs }) => {
  if (outputs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-[#858585] p-6">
        <Terminal size={32} className="mb-2 text-[#454545]" />
        <p className="text-xs font-medium">No execution output yet.</p>
        <p className="text-[11px] mt-1 text-[#858585]">
          Click 'Run' or press <kbd className="px-1 py-0.5 bg-[#333333] rounded">Ctrl+Enter</kbd> to execute your active Python file.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 p-3 overflow-y-auto h-full">
      {outputs.map((result, idx) => (
        <ExecutionCard key={`${result.timestamp}-${idx}`} result={result} />
      ))}
    </div>
  );
};

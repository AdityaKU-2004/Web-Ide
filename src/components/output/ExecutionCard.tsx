import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Cpu, Code2 } from 'lucide-react';
import { ExecutionResult } from '../../types';
import { StatusBadge } from './StatusBadge';

interface ExecutionCardProps {
  result: ExecutionResult;
}

export const ExecutionCard: React.FC<ExecutionCardProps> = ({ result }) => {
  const isSuccess = result.exitCode === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-3 bg-[#252526] rounded-lg border border-[#333333] space-y-2 text-xs font-mono"
    >
      <div className="flex items-center justify-between border-b border-[#333333] pb-2">
        <div className="flex items-center gap-2">
          <StatusBadge
            type={isSuccess ? 'success' : 'error'}
            label={isSuccess ? 'Process Exited 0' : `Exit Code ${result.exitCode}`}
          />
          <span className="text-[#858585] text-[11px]">{result.timestamp}</span>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-[#858585]">
          <span className="flex items-center gap-1">
            <Clock size={11} className="text-[#569CD6]" />
            <span>{result.executionTimeMs}ms</span>
          </span>
          <span className="flex items-center gap-1">
            <Cpu size={11} className="text-[#CCA700]" />
            <span>{result.memoryUsedMb}MB</span>
          </span>
        </div>
      </div>

      {result.stdout && (
        <pre className="text-[#D4D4D4] whitespace-pre-wrap bg-[#1E1E1E] p-2.5 rounded border border-[#333333] overflow-x-auto leading-relaxed">
          {result.stdout}
        </pre>
      )}

      {result.stderr && (
        <pre className="text-[#F44747] whitespace-pre-wrap bg-[#3B1E1E]/50 p-2.5 rounded border border-[#6E2A2A] overflow-x-auto leading-relaxed">
          {result.stderr}
        </pre>
      )}
    </motion.div>
  );
};

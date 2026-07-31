import React from 'react';
import { TerminalEntry } from '../../types';
import { Prompt } from './Prompt';

interface HistoryProps {
  entries: TerminalEntry[];
}

export const History: React.FC<HistoryProps> = ({ entries }) => {
  return (
    <div className="flex flex-col gap-1.5 font-mono text-xs">
      {entries.map((entry) => {
        if (entry.type === 'input') {
          return (
            <div key={entry.id} className="flex items-start">
              <Prompt />
              <span className="text-[#DCDCAA] font-medium">{entry.text}</span>
            </div>
          );
        }

        if (entry.type === 'error') {
          return (
            <div key={entry.id} className="text-[#F44747] whitespace-pre-wrap pl-2 border-l-2 border-[#F44747]">
              {entry.text}
            </div>
          );
        }

        if (entry.type === 'success') {
          return (
            <div key={entry.id} className="text-[#89D185] whitespace-pre-wrap pl-2">
              {entry.text}
            </div>
          );
        }

        return (
          <div key={entry.id} className="text-[#CCCCCC] whitespace-pre-wrap">
            {entry.text}
          </div>
        );
      })}
    </div>
  );
};

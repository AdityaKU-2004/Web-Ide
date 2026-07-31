import React from 'react';

interface PromptProps {
  user?: string;
  host?: string;
  path?: string;
}

export const Prompt: React.FC<PromptProps> = ({
  user = 'user',
  host = 'pylite',
  path = '~/weather-app',
}) => {
  return (
    <span className="font-mono text-xs select-none">
      <span className="text-[#89D185] font-bold">(pylite-env)</span>{' '}
      <span className="text-[#569CD6] font-semibold">{user}@{host}</span>:
      <span className="text-[#CE9178] font-semibold">{path}</span>
      <span className="text-white font-bold">$</span>&nbsp;
    </span>
  );
};

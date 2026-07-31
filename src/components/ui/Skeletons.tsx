import React from 'react';
import { Skeleton } from './Skeleton';

export const ExplorerSkeleton: React.FC = () => {
  return (
    <div className="p-3 space-y-2">
      <Skeleton className="h-5 w-24" />
      <div className="pl-3 space-y-2 pt-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  );
};

export const SettingsSkeleton: React.FC = () => {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  );
};

export const TerminalSkeleton: React.FC = () => {
  return (
    <div className="p-3 space-y-2 font-mono">
      <Skeleton className="h-4 w-64" />
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-80" />
    </div>
  );
};

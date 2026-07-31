import React from 'react';
import { Skeleton } from './Skeleton';

export const EditorSkeleton: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-900 p-4 space-y-3">
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-6 w-28" />
      </div>
      <div className="space-y-2 pt-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  );
};

import React from 'react';
import { Skeleton } from './Skeleton';

export const ExplorerSkeleton: React.FC = () => {
  return (
    <div className="p-3 space-y-2.5">
      <Skeleton className="h-4 w-28" />
      <div className="pl-3 space-y-2 pt-1">
        <Skeleton className="h-3.5 w-36" />
        <Skeleton className="h-3.5 w-28" />
        <Skeleton className="h-3.5 w-40" />
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-3.5 w-24" />
      </div>
    </div>
  );
};

export const SettingsSkeleton: React.FC = () => {
  return (
    <div className="p-6 space-y-5">
      <Skeleton className="h-6 w-48" />
      <div className="space-y-3 pt-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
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

export const OutputSkeleton: React.FC = () => {
  return (
    <div className="p-4 space-y-2 font-mono">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
};

export const ProblemsSkeleton: React.FC = () => {
  return (
    <div className="p-3 space-y-2">
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
    </div>
  );
};

export const CommandPaletteSkeleton: React.FC = () => {
  return (
    <div className="p-4 space-y-3">
      <Skeleton className="h-10 w-full" />
      <div className="space-y-2 pt-2">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    </div>
  );
};

export const ProjectLoadingSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-8 space-y-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <Skeleton className="h-5 w-48" />
      <Skeleton className="h-3 w-64" />
    </div>
  );
};

export const RecentProjectsSkeleton: React.FC = () => {
  return (
    <div className="space-y-2">
      <Skeleton className="h-12 w-full rounded-lg" />
      <Skeleton className="h-12 w-full rounded-lg" />
      <Skeleton className="h-12 w-full rounded-lg" />
    </div>
  );
};

export const StorageSkeleton: React.FC = () => {
  return (
    <div className="p-4 space-y-3">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-3 w-full rounded-full" />
      <Skeleton className="h-3 w-2/3" />
    </div>
  );
};

export const PackageManagerSkeleton: React.FC = () => {
  return (
    <div className="p-3 space-y-3">
      <Skeleton className="h-9 w-full" />
      <div className="space-y-2 pt-2">
        <Skeleton className="h-14 w-full rounded-lg" />
        <Skeleton className="h-14 w-full rounded-lg" />
        <Skeleton className="h-14 w-full rounded-lg" />
      </div>
    </div>
  );
};

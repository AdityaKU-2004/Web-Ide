import React from 'react';
import {
  FolderOpen,
  FileCode,
  Terminal,
  Search,
  Package,
  CheckCircle2,
  History,
  FolderKanban,
} from 'lucide-react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-10 px-4 text-center select-none ${className}`}>
      {icon && <div className="mb-3 text-slate-500">{icon}</div>}
      <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
      {description && (
        <p className="text-xs text-slate-400 mt-1 max-w-sm leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export const NoProjectEmptyState: React.FC<{ onNewProject?: () => void }> = ({ onNewProject }) => (
  <EmptyState
    icon={<FolderKanban className="w-10 h-10 text-slate-600" />}
    title="No Active Project"
    description="Create a new Python project or open an existing workspace to start coding."
    action={
      onNewProject && (
        <button
          onClick={onNewProject}
          className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-medium transition-colors"
        >
          Create Project
        </button>
      )
    }
  />
);

export const NoFilesEmptyState: React.FC<{ onCreateFile?: () => void }> = ({ onCreateFile }) => (
  <EmptyState
    icon={<FileCode className="w-10 h-10 text-slate-600" />}
    title="Workspace Empty"
    description="There are no files in this folder. Create your first Python script to begin."
    action={
      onCreateFile && (
        <button
          onClick={onCreateFile}
          className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-medium transition-colors"
        >
          New Python File
        </button>
      )
    }
  />
);

export const NoOutputEmptyState: React.FC = () => (
  <EmptyState
    icon={<Terminal className="w-10 h-10 text-slate-600" />}
    title="No Output Captured"
    description="Run a Python file (Ctrl+Enter or click Run) to see standard output and execution results here."
  />
);

export const NoSearchResultsEmptyState: React.FC<{ query?: string }> = ({ query }) => (
  <EmptyState
    icon={<Search className="w-10 h-10 text-slate-600" />}
    title="No Matches Found"
    description={query ? `No files or symbols matched '${query}'.` : 'Try searching for file names, symbols, or code text.'}
  />
);

export const NoPackagesEmptyState: React.FC = () => (
  <EmptyState
    icon={<Package className="w-10 h-10 text-slate-600" />}
    title="No Installed Packages"
    description="Search PyPI or Pyodide wheels above to install Python libraries like numpy, pandas, or matplotlib."
  />
);

export const NoDiagnosticsEmptyState: React.FC = () => (
  <EmptyState
    icon={<CheckCircle2 className="w-10 h-10 text-emerald-500/80" />}
    title="No Diagnostics or Errors"
    description="Your Python workspace clean! No syntax problems or static code errors detected."
  />
);

export const NoHistoryEmptyState: React.FC = () => (
  <EmptyState
    icon={<History className="w-10 h-10 text-slate-600" />}
    title="No Execution History"
    description="Recent script runs and output snapshots will appear here."
  />
);

export const NoRecentProjectsEmptyState: React.FC = () => (
  <EmptyState
    icon={<FolderOpen className="w-10 h-10 text-slate-600" />}
    title="No Recent Workspaces"
    description="Projects you create or open in PyLite IDE will be saved here for offline access."
  />
);

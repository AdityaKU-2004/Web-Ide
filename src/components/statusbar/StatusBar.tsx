import React from 'react';
import {
  GitBranch,
  AlertTriangle,
  Zap,
  Cpu,
  CheckCircle2,
  Globe,
  Code,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';

export const StatusBar: React.FC = () => {
  const { theme: themeId, problems, isExecuting, settings, toggleBottomPanel } = useIDEStore();
  const theme = THEMES[themeId] || THEMES['vs-dark'];

  const errorCount = problems.filter((p) => p.severity === 'error').length;
  const warningCount = problems.filter((p) => p.severity === 'warning').length;

  return (
    <footer
      className="h-6 bg-[#007ACC] text-white flex items-center px-3 justify-between text-[11px] select-none shrink-0 z-30 font-sans"
    >
      {/* Left Items */}
      <div className="flex items-center gap-4">
        {/* Git Branch */}
        <div className="flex items-center gap-1 hover:opacity-80 cursor-pointer">
          <GitBranch size={13} />
          <span>main*</span>
        </div>

        {/* Diagnostic Problems Count */}
        <button
          onClick={toggleBottomPanel}
          className="flex items-center gap-1 hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors"
        >
          <AlertTriangle size={12} />
          <span>{errorCount} Errors, {warningCount} Warnings</span>
        </button>

        {/* Status indicator */}
        {isExecuting && (
          <div className="flex items-center gap-1 text-white font-bold animate-pulse">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>Executing...</span>
          </div>
        )}
      </div>

      {/* Right Items */}
      <div className="flex items-center gap-4">
        <span className="hidden md:inline">Ln 14, Col 21</span>
        <span className="hidden sm:inline">Spaces: {settings.tabSize}</span>
        <span className="hidden md:inline">UTF-8</span>

        {/* Python Interpreter */}
        <div className="flex items-center gap-1">
          <span className="opacity-90">Python 3.11.2</span>
          <div className="w-2 h-2 rounded-full bg-white opacity-80" />
        </div>

        {/* Memory Badge */}
        <div className="hidden lg:flex items-center gap-1 opacity-90">
          <Cpu size={12} />
          <span>18.4 MB</span>
        </div>
      </div>
    </footer>
  );
};

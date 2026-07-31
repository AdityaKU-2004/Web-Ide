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
      className="h-6 flex items-center justify-between px-3 text-[11px] font-mono select-none border-t shrink-0 z-30"
      style={{
        backgroundColor: theme.colors.bgStatusBar,
        borderColor: theme.colors.border,
        color: theme.colors.accentForeground,
      }}
    >
      {/* Left Items */}
      <div className="flex items-center gap-3">
        {/* Git Branch */}
        <div className="flex items-center gap-1 hover:opacity-80 cursor-pointer">
          <GitBranch size={12} />
          <span>main</span>
        </div>

        {/* Diagnostic Problems Count */}
        <button
          onClick={toggleBottomPanel}
          className="flex items-center gap-1.5 hover:bg-black/20 px-1.5 py-0.5 rounded transition-colors"
        >
          <span className="flex items-center gap-0.5 text-rose-200">
            <span className="font-bold">🚫</span>
            <span>{errorCount}</span>
          </span>
          <span className="flex items-center gap-0.5 text-amber-200">
            <AlertTriangle size={11} />
            <span>{warningCount}</span>
          </span>
        </button>

        {/* Status indicator */}
        {isExecuting ? (
          <div className="flex items-center gap-1 text-emerald-200 font-bold animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
            <span>Executing Python...</span>
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-1 opacity-80">
            <CheckCircle2 size={11} />
            <span>Ready</span>
          </div>
        )}
      </div>

      {/* Right Items */}
      <div className="flex items-center gap-3">
        {/* Line & Column */}
        <div className="hidden md:block">Ln 14, Col 22</div>

        {/* Indent Spaces */}
        <div className="hidden sm:block">Spaces: {settings.tabSize}</div>

        {/* Encoding */}
        <div className="hidden md:block">UTF-8</div>

        {/* Python Interpreter */}
        <div className="flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded border border-white/10 font-bold text-sky-200">
          <Code size={11} />
          <span>Python 3.11.8 (Wasm)</span>
        </div>

        {/* Memory Usage */}
        <div className="hidden lg:flex items-center gap-1 opacity-90">
          <Cpu size={11} />
          <span>18.4 MB</span>
        </div>

        {/* Offline Ready Badge */}
        <div className="flex items-center gap-1 text-emerald-200 font-bold">
          <Zap size={11} />
          <span className="hidden sm:inline">Offline Ready</span>
        </div>
      </div>
    </footer>
  );
};

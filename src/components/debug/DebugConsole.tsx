import React, { useState } from 'react';
import { Bug, Layers, Play, Square, Circle } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

export const DebugConsole: React.FC = () => {
  const { isDebugMode, debugCurrentFile, stopExecution } = useIDEStore();
  const [activeTab, setActiveTab] = useState<'console' | 'variables' | 'breakpoints' | 'stack'>(
    'console'
  );

  const mockVariables: { name: string; type: string; value: string }[] = [];
  const mockBreakpoints: { file: string; line: number; enabled: boolean }[] = [];
  const mockCallStack: { fn: string; file: string; line: number }[] = [];

  return (
    <div className="flex flex-col h-full bg-[#1E1E1E] text-xs font-mono select-none">
      {/* Header Toolbar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#252526] border-b border-[#333333] shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
            <Bug size={14} />
            <span>Debug Console</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-[#858585]">
            <button
              onClick={() => setActiveTab('console')}
              className={`px-2 py-0.5 rounded transition-colors ${
                activeTab === 'console' ? 'bg-[#333333] text-white font-medium' : 'hover:text-white'
              }`}
            >
              Console
            </button>
            <button
              onClick={() => setActiveTab('variables')}
              className={`px-2 py-0.5 rounded transition-colors ${
                activeTab === 'variables' ? 'bg-[#333333] text-white font-medium' : 'hover:text-white'
              }`}
            >
              Variables ({mockVariables.length})
            </button>
            <button
              onClick={() => setActiveTab('breakpoints')}
              className={`px-2 py-0.5 rounded transition-colors ${
                activeTab === 'breakpoints' ? 'bg-[#333333] text-white font-medium' : 'hover:text-white'
              }`}
            >
              Breakpoints ({mockBreakpoints.length})
            </button>
            <button
              onClick={() => setActiveTab('stack')}
              className={`px-2 py-0.5 rounded transition-colors ${
                activeTab === 'stack' ? 'bg-[#333333] text-white font-medium' : 'hover:text-white'
              }`}
            >
              Call Stack
            </button>
          </div>
        </div>

        <div>
          {isDebugMode ? (
            <button
              onClick={stopExecution}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#F44747]/20 text-[#F44747] hover:bg-[#F44747]/30 transition-colors font-medium text-[11px]"
            >
              <Square size={12} fill="currentColor" />
              <span>Detach Debugger</span>
            </button>
          ) : (
            <button
              onClick={debugCurrentFile}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-colors font-medium text-[11px]"
            >
              <Play size={12} fill="currentColor" />
              <span>Start Debugger</span>
            </button>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-3">
        {activeTab === 'console' && (
          <div className="space-y-1.5 text-[#D4D4D4]">
            {isDebugMode ? (
              <>
                <div className="text-[#858585]">py-debug&gt; Connecting to PyLite Wasm Debugger...</div>
                <div className="text-[#89D185]">py-debug&gt; Debugger attached successfully. Thread ID 0x1a8f</div>
              </>
            ) : (
              <div className="text-[#858585]">Debugger inactive. Click 'Start Debugger' to inspect code execution.</div>
            )}
          </div>
        )}

        {activeTab === 'variables' && (
          <div className="space-y-1">
            <div className="text-[#858585] text-[11px] mb-2 uppercase font-semibold">Locals & Globals</div>
            {mockVariables.length === 0 ? (
              <div className="text-[#858585] text-[11px]">No active scope variables.</div>
            ) : (
              mockVariables.map((v) => (
                <div key={v.name} className="flex items-center justify-between p-1.5 bg-[#252526] rounded border border-[#333333]">
                  <span className="text-[#9CDCFE] font-bold">{v.name}</span>
                  <span className="text-[#4EC9B0] text-[11px]">{v.type}</span>
                  <span className="text-[#CE9178]">{v.value}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'breakpoints' && (
          <div className="space-y-1">
            <div className="text-[#858585] text-[11px] mb-2 uppercase font-semibold">Active Breakpoints</div>
            {mockBreakpoints.length === 0 ? (
              <div className="text-[#858585] text-[11px]">No breakpoints set in gutter.</div>
            ) : (
              mockBreakpoints.map((bp, idx) => (
                <div key={idx} className="flex items-center justify-between p-1.5 bg-[#252526] rounded border border-[#333333]">
                  <div className="flex items-center gap-2">
                    <Circle size={10} className="fill-[#F44747] text-[#F44747]" />
                    <span className="text-white">{bp.file}</span>
                  </div>
                  <span className="text-[#007ACC]">Line {bp.line}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'stack' && (
          <div className="space-y-1">
            <div className="text-[#858585] text-[11px] mb-2 uppercase font-semibold">Call Stack Frames</div>
            {mockCallStack.length === 0 ? (
              <div className="text-[#858585] text-[11px]">No active call stack frames.</div>
            ) : (
              mockCallStack.map((frame, idx) => (
                <div key={idx} className="flex items-center justify-between p-1.5 bg-[#252526] rounded border border-[#333333]">
                  <div className="flex items-center gap-2">
                    <Layers size={12} className="text-[#569CD6]" />
                    <span className="text-[#DCDCAA] font-bold">{frame.fn}</span>
                  </div>
                  <span className="text-[#858585] text-[11px]">
                    {frame.file}:{frame.line}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

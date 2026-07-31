import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, Info, CheckCircle2, Search } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { DiagnosticProblem } from '../../types';

export const ProblemsPanel: React.FC = () => {
  const { problems, openFileInTab, files, addToast } = useIDEStore();
  const [filterText, setFilterText] = useState('');

  const filteredProblems = problems.filter(
    (p) =>
      p.message.toLowerCase().includes(filterText.toLowerCase()) ||
      p.fileName.toLowerCase().includes(filterText.toLowerCase())
  );

  const handleRowClick = (problem: DiagnosticProblem) => {
    const fileObj = files.find((f) => f.name.toLowerCase() === problem.fileName.toLowerCase());
    if (fileObj) {
      openFileInTab(fileObj.id);
      addToast({
        type: 'info',
        title: 'Navigated to Code',
        message: `Opened ${problem.fileName} at line ${problem.line}, column ${problem.column}`,
      });
    } else {
      addToast({
        type: 'info',
        title: 'Diagnostic Selected',
        message: `${problem.fileName}:${problem.line}:${problem.column} - ${problem.message}`,
      });
    }
  };

  const getSeverityIcon = (severity: 'error' | 'warning' | 'info') => {
    switch (severity) {
      case 'error':
        return <AlertCircle size={14} className="text-[#F44747] shrink-0" />;
      case 'warning':
        return <AlertTriangle size={14} className="text-[#CCA700] shrink-0" />;
      default:
        return <Info size={14} className="text-[#3794FF] shrink-0" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#1E1E1E] text-xs font-mono select-none">
      {/* Header Toolbar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#252526] border-b border-[#333333] shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[#858585]">Problems</span>
          <span className="px-2 py-0.5 rounded-full bg-[#007ACC]/20 text-[#007ACC] text-[11px]">
            {problems.length} items
          </span>
        </div>

        <div className="relative flex items-center max-w-xs w-48">
          <Search size={12} className="absolute left-2 text-[#858585]" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter problems..."
            className="w-full pl-7 pr-2 py-0.5 bg-[#1E1E1E] text-[#D4D4D4] border border-[#333333] rounded text-[11px] focus:outline-none focus:border-[#007ACC]"
          />
        </div>
      </div>

      {/* Problems Table / List */}
      <div className="flex-1 overflow-y-auto p-1">
        {filteredProblems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-[#858585] p-6">
            <CheckCircle2 size={32} className="mb-2 text-[#89D185]" />
            <p className="font-medium">No problems detected in workspace</p>
          </div>
        ) : (
          <div className="divide-y divide-[#333333]">
            {filteredProblems.map((prob) => (
              <div
                key={prob.id}
                onClick={() => handleRowClick(prob)}
                className="flex items-start gap-2.5 p-2 hover:bg-[#2A2D2E] cursor-pointer transition-colors rounded"
              >
                {getSeverityIcon(prob.severity)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[#D4D4D4] font-medium truncate">{prob.message}</span>
                    <span className="text-[#858585] text-[11px] shrink-0 ml-2">
                      {prob.fileName}:[{prob.line}, {prob.column}]
                    </span>
                  </div>
                  {prob.code && (
                    <div className="text-[11px] text-[#858585] mt-0.5 font-sans">
                      Rule: {prob.code}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

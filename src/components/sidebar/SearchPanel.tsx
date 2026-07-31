import React, { useState } from 'react';
import { Search, Replace, CaseSensitive, WholeWord, Regex, ArrowRight } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';

export const SearchPanel: React.FC = () => {
  const { files, openFileInTab, setGotoLocation, updateFileContent, addToast } = useIDEStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [replaceTerm, setReplaceTerm] = useState('');
  const [isCaseSensitive, setIsCaseSensitive] = useState(false);
  const [isWholeWord, setIsWholeWord] = useState(false);
  const [isRegex, setIsRegex] = useState(false);

  // Search logic across file contents
  const results = searchTerm
    ? files
        .filter((f) => f.type === 'file' && f.content)
        .flatMap((file) => {
          const lines = (file.content || '').split('\n');
          const matches: { lineNum: number; lineText: string }[] = [];
          lines.forEach((line, idx) => {
            let match = false;
            if (isRegex) {
              try {
                const flags = isCaseSensitive ? '' : 'i';
                const pattern = isWholeWord ? `\\b${searchTerm}\\b` : searchTerm;
                const re = new RegExp(pattern, flags);
                match = re.test(line);
              } catch {
                match = false;
              }
            } else if (isWholeWord) {
              const flags = isCaseSensitive ? '' : 'i';
              const re = new RegExp(`\\b${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, flags);
              match = re.test(line);
            } else if (isCaseSensitive) {
              match = line.includes(searchTerm);
            } else {
              match = line.toLowerCase().includes(searchTerm.toLowerCase());
            }

            if (match) {
              matches.push({ lineNum: idx + 1, lineText: line.trim() });
            }
          });
          return matches.length > 0 ? [{ file, matches }] : [];
        })
    : [];

  const handleResultClick = (fileId: string, lineNum: number) => {
    openFileInTab(fileId);
    setGotoLocation({ fileId, line: lineNum });
  };

  const handleReplaceAll = () => {
    if (!searchTerm) return;
    let count = 0;

    results.forEach(({ file }) => {
      if (!file.content) return;
      let newContent = file.content;
      let flags = 'g';
      if (!isCaseSensitive) flags += 'i';

      let pattern = searchTerm;
      if (!isRegex) {
        pattern = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }
      if (isWholeWord) {
        pattern = `\\b${pattern}\\b`;
      }

      try {
        const re = new RegExp(pattern, flags);
        const matchesCount = (file.content.match(re) || []).length;
        if (matchesCount > 0) {
          newContent = file.content.replace(re, replaceTerm);
          updateFileContent(file.id, newContent);
          count += matchesCount;
        }
      } catch (err) {
        console.error('Replace error:', err);
      }
    });

    addToast({
      type: 'success',
      title: 'Replace Complete',
      message: `Replaced ${count} occurrences of '${searchTerm}' with '${replaceTerm}'`,
    });
  };

  return (
    <div className="flex flex-col h-full text-xs p-3 select-none">
      <div className="uppercase tracking-wider text-[10px] font-bold text-muted-foreground mb-3">
        Search & Replace
      </div>

      {/* Search Input Box */}
      <div className="flex flex-col gap-2 mb-3">
        <div className="relative flex items-center">
          <Search size={14} className="absolute left-2.5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search in all files..."
            className="w-full pl-8 pr-20 py-1.5 bg-white/5 rounded border border-white/10 text-xs focus:outline-none focus:border-sky-500/50"
          />
          <div className="absolute right-1.5 flex items-center gap-0.5">
            <button
              onClick={() => setIsCaseSensitive(!isCaseSensitive)}
              className={`p-1 rounded text-[10px] transition-colors ${
                isCaseSensitive ? 'bg-sky-500/30 text-sky-300 font-bold' : 'text-muted-foreground hover:bg-white/10'
              }`}
              title="Match Case"
            >
              <CaseSensitive size={13} />
            </button>
            <button
              onClick={() => setIsWholeWord(!isWholeWord)}
              className={`p-1 rounded text-[10px] transition-colors ${
                isWholeWord ? 'bg-sky-500/30 text-sky-300 font-bold' : 'text-muted-foreground hover:bg-white/10'
              }`}
              title="Match Whole Word"
            >
              <WholeWord size={13} />
            </button>
            <button
              onClick={() => setIsRegex(!isRegex)}
              className={`p-1 rounded text-[10px] transition-colors ${
                isRegex ? 'bg-sky-500/30 text-sky-300 font-bold' : 'text-muted-foreground hover:bg-white/10'
              }`}
              title="Use Regular Expression"
            >
              <Regex size={13} />
            </button>
          </div>
        </div>

        {/* Replace Input Box */}
        <div className="relative flex items-center">
          <Replace size={14} className="absolute left-2.5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={replaceTerm}
            onChange={(e) => setReplaceTerm(e.target.value)}
            placeholder="Replace with..."
            className="w-full pl-8 pr-10 py-1.5 bg-white/5 rounded border border-white/10 text-xs focus:outline-none focus:border-sky-500/50"
          />
          <button
            onClick={handleReplaceAll}
            className="absolute right-1.5 p-1 rounded hover:bg-white/10 text-sky-400 hover:text-sky-300 transition-colors"
            title="Replace All"
          >
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Results Header */}
      <div className="text-[11px] font-medium text-muted-foreground mb-2 flex items-center justify-between">
        <span>
          {searchTerm
            ? `${results.reduce((acc, r) => acc + r.matches.length, 0)} results in ${results.length} files`
            : 'Type to search...'}
        </span>
      </div>

      {/* Results Tree */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {results.map(({ file, matches }) => (
          <div key={file.id} className="border border-white/5 rounded p-2 bg-white/5">
            <button
              onClick={() => handleResultClick(file.id, matches[0]?.lineNum || 1)}
              className="font-semibold text-sky-300 hover:underline mb-1 text-left w-full truncate block"
            >
              📄 {file.name} ({matches.length})
            </button>
            <div className="space-y-1">
              {matches.map((m, idx) => (
                <div
                  key={idx}
                  onClick={() => handleResultClick(file.id, m.lineNum)}
                  className="flex items-center gap-2 text-[11px] font-mono hover:bg-white/10 p-1.5 rounded cursor-pointer text-muted-foreground hover:text-white transition-colors"
                >
                  <span className="text-amber-400 shrink-0 font-bold">L{m.lineNum}:</span>
                  <span className="truncate">{m.lineText}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

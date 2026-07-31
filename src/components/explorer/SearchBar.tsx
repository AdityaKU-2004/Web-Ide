import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Filter files...',
}) => {
  return (
    <div className="p-2 border-b border-[#333333] bg-[#252526]">
      <div className="relative flex items-center">
        <Search size={13} className="absolute left-2.5 text-[#858585] pointer-events-none" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-8 pr-7 py-1 bg-[#1E1E1E] text-[#D4D4D4] rounded border border-[#333333] text-xs focus:outline-none focus:border-[#007ACC]"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-2 text-[#858585] hover:text-white"
          >
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  );
};

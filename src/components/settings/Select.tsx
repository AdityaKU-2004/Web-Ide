import React from 'react';

export interface SelectOption<T extends string | number> {
  value: T;
  label: string;
}

interface SelectProps<T extends string | number> {
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  className?: string;
}

export function Select<T extends string | number>({
  value,
  options,
  onChange,
  className = '',
}: SelectProps<T>) {
  return (
    <select
      value={value}
      onChange={(e) => {
        const selected = options.find((opt) => String(opt.value) === e.target.value);
        if (selected) onChange(selected.value);
      }}
      className={`bg-slate-800 text-slate-100 border border-slate-700/80 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-sky-500 transition-colors ${className}`}
    >
      {options.map((opt) => (
        <option key={String(opt.value)} value={String(opt.value)} className="bg-slate-900 text-slate-100">
          {opt.label}
        </option>
      ))}
    </select>
  );
}

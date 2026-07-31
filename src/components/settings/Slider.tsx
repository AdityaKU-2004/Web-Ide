import React from 'react';

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  unit?: string;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  min,
  max,
  step = 1,
  onChange,
  unit = '',
}) => {
  return (
    <div className="flex items-center space-x-3">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-28 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-400"
      />
      <span className="text-xs font-mono font-medium text-sky-400 w-12 text-right">
        {value}
        {unit}
      </span>
    </div>
  );
};

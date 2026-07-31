import React from 'react';
import { THEMES } from '../../constants/themes';
import { ThemeId } from '../../types';
import { useIDEStore } from '../../store/useIDEStore';
import { Check } from 'lucide-react';

export const ThemeSelector: React.FC = () => {
  const { theme: activeThemeId, setTheme, addToast } = useIDEStore();

  const handleSelectTheme = (id: ThemeId, name: string) => {
    setTheme(id);
    addToast({
      type: 'info',
      title: 'Theme Applied',
      message: `Switched workspace theme to '${name}'`,
    });
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      {Object.values(THEMES).map((theme) => {
        const isSelected = activeThemeId === theme.id;
        return (
          <div
            key={theme.id}
            onClick={() => handleSelectTheme(theme.id as ThemeId, theme.name)}
            className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
              isSelected
                ? 'border-sky-400 bg-sky-500/10 shadow-md ring-1 ring-sky-400'
                : 'border-slate-700/60 bg-slate-800/40 hover:bg-slate-800/80 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-xs text-slate-100">{theme.name}</span>
              {isSelected && (
                <span className="p-0.5 rounded-full bg-sky-500 text-slate-950">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              )}
            </div>

            {/* Color Palette Preview */}
            <div className="flex items-center space-x-1.5 p-2 rounded-lg bg-slate-950/60 border border-slate-800">
              <span
                className="w-4 h-4 rounded-full border border-white/20"
                style={{ backgroundColor: theme.colors.bgApp }}
                title="App Background"
              />
              <span
                className="w-4 h-4 rounded-full border border-white/20"
                style={{ backgroundColor: theme.colors.bgSidebar }}
                title="Sidebar Background"
              />
              <span
                className="w-4 h-4 rounded-full border border-white/20"
                style={{ backgroundColor: theme.colors.accent }}
                title="Accent Color"
              />
              <span
                className="w-4 h-4 rounded-full border border-white/20"
                style={{ backgroundColor: theme.colors.bgStatusBar }}
                title="Status Bar"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

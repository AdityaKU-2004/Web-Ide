import React from 'react';
import {
  Palette,
  Sliders,
  FolderTree,
  Terminal,
  Eye,
  Keyboard,
  Database,
  Zap,
  TestTube,
  Info,
} from 'lucide-react';
import { SettingsCategory } from '../../types';

interface SidebarProps {
  activeCategory: SettingsCategory;
  onSelectCategory: (category: SettingsCategory) => void;
}

const CATEGORIES: { id: SettingsCategory; label: string; icon: React.ElementType }[] = [
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'editor', label: 'Editor', icon: Sliders },
  { id: 'explorer', label: 'Explorer', icon: FolderTree },
  { id: 'terminal', label: 'Terminal', icon: Terminal },
  { id: 'accessibility', label: 'Accessibility', icon: Eye },
  { id: 'keyboard', label: 'Keyboard', icon: Keyboard },
  { id: 'storage', label: 'Storage', icon: Database },
  { id: 'performance', label: 'Performance', icon: Zap },
  { id: 'experimental', label: 'Experimental', icon: TestTube },
  { id: 'about', label: 'About', icon: Info },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeCategory, onSelectCategory }) => {
  return (
    <div className="w-48 border-r border-slate-700/80 p-2 space-y-1 bg-slate-900/60 shrink-0 text-xs select-none">
      <div className="px-3 py-1.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
        Categories
      </div>
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-left transition-all ${
              isActive
                ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30 shadow-sm'
                : 'hover:bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
};

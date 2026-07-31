import React from 'react';
import { Code2, Files, History, Package, Search, Settings } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { SidebarTab } from '../../types';

export const ActivityBar: React.FC = () => {
  const {
    activeSidebarTab,
    setActiveSidebarTab,
    sidebarCollapsed,
    theme: themeId,
    setSettingsDialogOpen,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];

  const items: { id: SidebarTab; label: string; icon: React.ReactNode }[] = [
    { id: 'explorer', label: 'File Explorer (Ctrl+Shift+E)', icon: <Files size={20} /> },
    { id: 'search', label: 'Global Search & Replace (Ctrl+Shift+F)', icon: <Search size={20} /> },
    { id: 'packages', label: 'PyPI Package Manager', icon: <Package size={20} /> },
    { id: 'snippets', label: 'Python Snippets Library', icon: <Code2 size={20} /> },
    { id: 'history', label: 'File & Project History', icon: <History size={20} /> },
  ];

  return (
    <aside
      className="w-14 flex flex-col justify-between items-center py-4 bg-[#333333] border-r border-[#1E1E1E] shrink-0 select-none z-10"
    >
      {/* Top Sidebar Navigation Icons */}
      <div className="flex flex-col items-center gap-6 w-full">
        {items.map((item) => {
          const isActive = activeSidebarTab === item.id && !sidebarCollapsed;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSidebarTab(item.id)}
              className={`relative w-full flex justify-center py-1 transition-all ${
                isActive
                  ? 'border-l-2 border-[#007ACC] text-white'
                  : 'text-[#858585] hover:text-white border-l-2 border-transparent'
              }`}
              title={item.label}
            >
              {item.icon}
            </button>
          );
        })}
      </div>

      {/* Bottom Settings Icon */}
      <div className="flex flex-col items-center gap-6 mb-2 w-full">
        <button
          onClick={() => setSettingsDialogOpen(true)}
          className="w-full flex justify-center text-[#858585] hover:text-white border-l-2 border-transparent transition-colors"
          title="Settings (Ctrl+,)"
        >
          <Settings size={22} />
        </button>
      </div>
    </aside>
  );
};

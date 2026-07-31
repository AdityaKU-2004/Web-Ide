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
      className="w-[56px] flex flex-col justify-between items-center py-2 shrink-0 border-r select-none z-10"
      style={{
        backgroundColor: theme.colors.bgActivityBar,
        borderColor: theme.colors.border,
      }}
    >
      {/* Top Sidebar Icons */}
      <div className="flex flex-col items-center gap-2 w-full">
        {items.map((item) => {
          const isActive = activeSidebarTab === item.id && !sidebarCollapsed;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSidebarTab(item.id)}
              className={`relative w-full h-11 flex items-center justify-center transition-all group ${
                isActive ? 'text-sky-400 font-bold' : 'text-muted-foreground hover:text-white'
              }`}
              title={item.label}
            >
              {/* Active Indicator Bar */}
              {isActive && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-sky-400 rounded-r" />
              )}
              <div
                className={`p-2 rounded-lg transition-transform group-hover:scale-105 ${
                  isActive ? 'bg-white/10' : 'group-hover:bg-white/5'
                }`}
              >
                {item.icon}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Settings Icon */}
      <div className="flex flex-col items-center w-full">
        <button
          onClick={() => setSettingsDialogOpen(true)}
          className="relative w-full h-11 flex items-center justify-center text-muted-foreground hover:text-white transition-all group"
          title="Settings (Ctrl+,)"
        >
          <div className="p-2 rounded-lg group-hover:bg-white/5 group-hover:scale-105 transition-transform">
            <Settings size={20} />
          </div>
        </button>
      </div>
    </aside>
  );
};

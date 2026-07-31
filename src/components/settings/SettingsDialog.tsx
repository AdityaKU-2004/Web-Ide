import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings,
  Sliders,
  Paintbrush,
  Type,
  Keyboard,
  Database,
  FlaskConical,
  X,
  Check,
  RotateCcw,
} from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';
import { ThemeId } from '../../types';

export const SettingsDialog: React.FC = () => {
  const {
    settingsDialogOpen,
    setSettingsDialogOpen,
    settings,
    updateSettings,
    theme: themeId,
    setTheme,
    resetToDemoProject,
    addToast,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const [activeCategory, setActiveCategory] = useState<'editor' | 'appearance' | 'fonts' | 'shortcuts' | 'storage'>('editor');

  if (!settingsDialogOpen) return null;

  const fontOptions = [
    "'Fira Code', monospace",
    "'JetBrains Mono', monospace",
    "'Source Code Pro', monospace",
    "Consolas, 'Courier New', monospace",
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-2xl h-[520px] rounded-2xl shadow-2xl border flex flex-col overflow-hidden backdrop-blur-2xl"
          style={{
            backgroundColor: theme.colors.bgHeader,
            borderColor: theme.colors.border,
            color: theme.colors.textPrimary,
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Settings size={18} className="text-sky-400" />
              <span>PyLite IDE Settings</span>
            </div>
            <button
              onClick={() => setSettingsDialogOpen(false)}
              className="p-1 rounded hover:bg-white/10 transition-colors text-muted-foreground hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="flex flex-1 overflow-hidden">
            {/* Sidebar Categories */}
            <div className="w-48 border-r border-white/10 p-2 space-y-1 bg-black/20 shrink-0 text-xs">
              <button
                onClick={() => setActiveCategory('editor')}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeCategory === 'editor' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'hover:bg-white/5 text-muted-foreground'
                }`}
              >
                <Sliders size={15} />
                <span>Editor</span>
              </button>
              <button
                onClick={() => setActiveCategory('appearance')}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeCategory === 'appearance' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'hover:bg-white/5 text-muted-foreground'
                }`}
              >
                <Paintbrush size={15} />
                <span>Appearance</span>
              </button>
              <button
                onClick={() => setActiveCategory('fonts')}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeCategory === 'fonts' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'hover:bg-white/5 text-muted-foreground'
                }`}
              >
                <Type size={15} />
                <span>Fonts</span>
              </button>
              <button
                onClick={() => setActiveCategory('shortcuts')}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeCategory === 'shortcuts' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'hover:bg-white/5 text-muted-foreground'
                }`}
              >
                <Keyboard size={15} />
                <span>Shortcuts</span>
              </button>
              <button
                onClick={() => setActiveCategory('storage')}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeCategory === 'storage' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'hover:bg-white/5 text-muted-foreground'
                }`}
              >
                <Database size={15} />
                <span>Storage</span>
              </button>
            </div>

            {/* Category Details */}
            <div className="flex-1 overflow-y-auto p-5 text-xs space-y-5">
              {activeCategory === 'editor' && (
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-sky-300">Monaco Editor Configuration</h3>

                  {/* Font Size */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <div>
                      <div className="font-semibold">Font Size ({settings.fontSize}px)</div>
                      <div className="text-[11px] text-muted-foreground">Adjust Monaco code font size</div>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={24}
                      value={settings.fontSize}
                      onChange={(e) => updateSettings({ fontSize: Number(e.target.value) })}
                      className="w-32 accent-sky-400"
                    />
                  </div>

                  {/* Tab Size */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <div>
                      <div className="font-semibold">Tab Indentation ({settings.tabSize} spaces)</div>
                      <div className="text-[11px] text-muted-foreground">Spaces per indentation level</div>
                    </div>
                    <select
                      value={settings.tabSize}
                      onChange={(e) => updateSettings({ tabSize: Number(e.target.value) })}
                      className="bg-black/40 border border-white/10 rounded px-2 py-1 text-xs text-white"
                    >
                      <option value={2}>2 spaces</option>
                      <option value={4}>4 spaces (PEP-8)</option>
                      <option value={8}>8 spaces</option>
                    </select>
                  </div>

                  {/* Minimap Toggle */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <div>
                      <div className="font-semibold">Code Minimap</div>
                      <div className="text-[11px] text-muted-foreground">Display right code preview minimap</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.minimap}
                      onChange={(e) => updateSettings({ minimap: e.target.checked })}
                      className="w-4 h-4 accent-sky-400 cursor-pointer"
                    />
                  </div>

                  {/* Word Wrap */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <div>
                      <div className="font-semibold">Word Wrap</div>
                      <div className="text-[11px] text-muted-foreground">Wrap long code lines inside viewport</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.wordWrap === 'on'}
                      onChange={(e) => updateSettings({ wordWrap: e.target.checked ? 'on' : 'off' })}
                      className="w-4 h-4 accent-sky-400 cursor-pointer"
                    />
                  </div>
                </div>
              )}

              {activeCategory === 'appearance' && (
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-sky-300">Theme & Visuals</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.values(THEMES).map((t) => (
                      <div
                        key={t.id}
                        onClick={() => setTheme(t.id as ThemeId)}
                        className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between transition-all ${
                          themeId === t.id ? 'border-sky-400 bg-sky-500/20 font-bold' : 'border-white/10 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/20"
                            style={{ backgroundColor: t.colors.bgApp }}
                          />
                          <span>{t.name}</span>
                        </div>
                        {themeId === t.id && <Check size={14} className="text-sky-400" />}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeCategory === 'fonts' && (
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-sky-300">Editor Monospace Font Family</h3>
                  <div className="space-y-2">
                    {fontOptions.map((font) => (
                      <div
                        key={font}
                        onClick={() => updateSettings({ fontFamily: font })}
                        className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between transition-all ${
                          settings.fontFamily === font ? 'border-sky-400 bg-sky-500/20 font-bold' : 'border-white/10 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <span style={{ fontFamily: font }} className="text-xs">
                          {font.split(',')[0].replace(/'/g, '')}
                        </span>
                        {settings.fontFamily === font && <Check size={14} className="text-sky-400" />}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeCategory === 'shortcuts' && (
                <div className="space-y-3">
                  <h3 className="font-bold text-sm text-sky-300">Global Hotkeys</h3>
                  <div className="space-y-2 font-mono text-xs">
                    {[
                      { key: 'Ctrl + Shift + P', label: 'Command Palette' },
                      { key: 'Ctrl + Enter', label: 'Run Active Script' },
                      { key: 'Ctrl + S', label: 'Save File Changes' },
                      { key: 'Ctrl + B', label: 'Toggle Left Sidebar' },
                      { key: 'Ctrl + `', label: 'Toggle Bottom Panel' },
                      { key: 'Ctrl + ,', label: 'Open Settings' },
                      { key: 'Ctrl + N', label: 'New File' },
                    ].map((hk) => (
                      <div key={hk.key} className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                        <span className="font-sans text-muted-foreground">{hk.label}</span>
                        <kbd className="px-2 py-0.5 rounded bg-white/10 text-sky-300 border border-white/10">
                          {hk.key}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeCategory === 'storage' && (
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-sky-300">IndexedDB Workspace Persistence</h3>
                  <div className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-2">
                    <p className="text-muted-foreground text-[11px]">
                      PyLite IDE automatically synchronizes all workspace files, tabs, and preferences into IndexedDB (`PyLiteIDEDB`) so your code is preserved across browser restarts.
                    </p>
                    <button
                      onClick={() => {
                        resetToDemoProject();
                        addToast({ type: 'info', title: 'Storage Reset', message: 'IndexedDB re-initialized' });
                      }}
                      className="px-3 py-1.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <RotateCcw size={13} />
                      <span>Reset IndexedDB Workspace</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

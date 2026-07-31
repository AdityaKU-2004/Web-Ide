import React, { useState, useMemo } from 'react';
import { useIDEStore } from '../../store/useIDEStore';
import { SettingsCategory } from '../../types';
import { Sidebar } from './Sidebar';
import { Search } from './Search';
import { Section } from './Section';
import { SettingRow } from './SettingRow';
import { Toggle } from './Toggle';
import { Select } from './Select';
import { Slider } from './Slider';
import { ThemeSelector } from './ThemeSelector';
import { ShortcutEditor } from './ShortcutEditor';
import { StorageSettings } from './StorageSettings';
import { About } from './About';
import { X } from 'lucide-react';

export const Settings: React.FC = () => {
  const {
    settingsDialogOpen,
    setSettingsDialogOpen,
    settings,
    updateSettings,
    aboutDialogOpen,
    setAboutDialogOpen,
  } = useIDEStore();

  const [category, setCategory] = useState<SettingsCategory>('appearance');
  const [searchQuery, setSearchQuery] = useState('');

  const fontOptions = [
    { value: "'Fira Code', 'JetBrains Mono', Consolas, monospace", label: 'Fira Code' },
    { value: "'JetBrains Mono', 'Fira Code', monospace", label: 'JetBrains Mono' },
    { value: "'Source Code Pro', monospace", label: 'Source Code Pro' },
    { value: "Consolas, 'Courier New', monospace", label: 'Consolas / System Monospace' },
  ];

  const wordWrapOptions = [
    { value: 'on', label: 'On' },
    { value: 'off', label: 'Off' },
    { value: 'wordWrapColumn', label: 'At Column' },
  ];

  const lineNumbersOptions = [
    { value: 'on', label: 'On' },
    { value: 'off', label: 'Off' },
    { value: 'relative', label: 'Relative' },
  ];

  const cursorStyleOptions = [
    { value: 'line', label: 'Line (|)' },
    { value: 'block', label: 'Block (█)' },
    { value: 'underline', label: 'Underline (_)' },
  ];

  const renderWhitespaceOptions = [
    { value: 'none', label: 'None' },
    { value: 'boundary', label: 'Boundary' },
    { value: 'all', label: 'All' },
  ];

  if (!settingsDialogOpen && !aboutDialogOpen) return null;

  const handleClose = () => {
    setSettingsDialogOpen(false);
    setAboutDialogOpen(false);
  };

  const activeCat = aboutDialogOpen ? 'about' : category;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md select-none">
      <div className="relative w-full max-w-3xl h-[560px] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-700/80 bg-slate-950/80">
          <div className="flex items-center space-x-2 font-bold text-sm text-slate-100">
            <span className="text-sky-400">⚙️</span>
            <span>PyLite IDE Settings</span>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Search Bar */}
        <Search value={searchQuery} onChange={setSearchQuery} />

        {/* Body Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Category Navigation */}
          <Sidebar activeCategory={activeCat} onSelectCategory={setCategory} />

          {/* Settings Panel Content */}
          <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-slate-700">
            {activeCat === 'appearance' && (
              <Section title="Appearance & Themes" description="Customize visual themes, accents, and UI density">
                <SettingRow title="Color Theme" description="Select from 12 dark, light, and glassmorphism themes">
                  <div className="w-full">
                    <ThemeSelector />
                  </div>
                </SettingRow>
                <SettingRow title="Glassmorphism FX" description="Enable translucent blurred panel overlays">
                  <Toggle
                    checked={settings.glassmorphism}
                    onChange={(checked) => updateSettings({ glassmorphism: checked })}
                  />
                </SettingRow>
              </Section>
            )}

            {activeCat === 'editor' && (
              <Section title="Editor Configuration" description="Customize Monaco editor font, indentation, wrapping, and minimap">
                <SettingRow title="Font Size" description="Editor font size in pixels">
                  <Slider
                    min={10}
                    max={28}
                    value={settings.fontSize}
                    onChange={(val) => updateSettings({ fontSize: val })}
                    unit="px"
                  />
                </SettingRow>
                <SettingRow title="Font Family" description="Primary code typography">
                  <Select
                    value={settings.fontFamily}
                    options={fontOptions}
                    onChange={(val) => updateSettings({ fontFamily: val })}
                  />
                </SettingRow>
                <SettingRow title="Tab Size" description="Number of spaces per tab indentation (PEP-8 standard: 4)">
                  <Select
                    value={settings.tabSize}
                    options={[
                      { value: 2, label: '2 spaces' },
                      { value: 4, label: '4 spaces' },
                      { value: 8, label: '8 spaces' },
                    ]}
                    onChange={(val) => updateSettings({ tabSize: Number(val) })}
                  />
                </SettingRow>
                <SettingRow title="Code Minimap" description="Show overview code thumbnail on right edge">
                  <Toggle
                    checked={settings.minimap}
                    onChange={(checked) => updateSettings({ minimap: checked })}
                  />
                </SettingRow>
                <SettingRow title="Word Wrap" description="Wrap long lines to fit within editor width">
                  <Select
                    value={settings.wordWrap}
                    options={wordWrapOptions}
                    onChange={(val) => updateSettings({ wordWrap: val as any })}
                  />
                </SettingRow>
                <SettingRow title="Line Numbers" description="Display line numbers margin">
                  <Select
                    value={settings.lineNumbers}
                    options={lineNumbersOptions}
                    onChange={(val) => updateSettings({ lineNumbers: val as any })}
                  />
                </SettingRow>
                <SettingRow title="Cursor Style" description="Cursor appearance animation style">
                  <Select
                    value={settings.cursorStyle}
                    options={cursorStyleOptions}
                    onChange={(val) => updateSettings({ cursorStyle: val as any })}
                  />
                </SettingRow>
                <SettingRow title="Render Whitespace" description="Highlight space and tab characters">
                  <Select
                    value={settings.renderWhitespace}
                    options={renderWhitespaceOptions}
                    onChange={(val) => updateSettings({ renderWhitespace: val as any })}
                  />
                </SettingRow>
                <SettingRow title="Auto Save" description="Automatically save file edits to IndexedDB">
                  <Toggle
                    checked={settings.autoSave}
                    onChange={(checked) => updateSettings({ autoSave: checked })}
                  />
                </SettingRow>
              </Section>
            )}

            {activeCat === 'explorer' && (
              <Section title="File Explorer Settings" description="Configure file tree display and sorting preferences">
                <SettingRow title="Compact Folders" description="Collapse single child folder hierarchies into single row">
                  <Toggle checked={true} onChange={() => {}} />
                </SettingRow>
                <SettingRow title="Expand Folders on Click" description="Expand folders on single click instead of double click">
                  <Toggle checked={true} onChange={() => {}} />
                </SettingRow>
                <SettingRow title="Show Hidden Files" description="Show files starting with dot (.) in explorer">
                  <Toggle checked={false} onChange={() => {}} />
                </SettingRow>
              </Section>
            )}

            {activeCat === 'terminal' && (
              <Section title="Terminal Emulator Settings" description="Configure Wasm terminal font, cursor, and scrollback">
                <SettingRow title="Terminal Cursor Style" description="Cursor style in interactive Wasm terminal">
                  <Select
                    value="block"
                    options={[
                      { value: 'block', label: 'Block (█)' },
                      { value: 'line', label: 'Bar (|)' },
                      { value: 'underline', label: 'Underline (_)' },
                    ]}
                    onChange={() => {}}
                  />
                </SettingRow>
                <SettingRow title="Terminal Scrollback Buffer" description="Maximum lines to retain in terminal history">
                  <Slider min={500} max={5000} step={500} value={2000} onChange={() => {}} unit=" lines" />
                </SettingRow>
              </Section>
            )}

            {activeCat === 'accessibility' && (
              <Section title="Accessibility Settings" description="Screen reader support and high contrast options">
                <SettingRow title="High Contrast Mode" description="Increase color contrast across UI borders">
                  <Toggle checked={false} onChange={() => {}} />
                </SettingRow>
                <SettingRow title="Reduce Motion" description="Disable layout transitions and animations">
                  <Toggle checked={false} onChange={() => {}} />
                </SettingRow>
              </Section>
            )}

            {activeCat === 'keyboard' && (
              <Section title="Keyboard Shortcuts" description="View and manage global IDE hotkeys">
                <ShortcutEditor />
              </Section>
            )}

            {activeCat === 'storage' && (
              <Section title="IndexedDB Workspace Storage" description="Inspect local storage, export backup, or reset workspace">
                <StorageSettings />
              </Section>
            )}

            {activeCat === 'performance' && (
              <Section title="Performance Options" description="Optimize UI rendering and background compilation">
                <SettingRow title="Hardware Acceleration" description="Use GPU accelerated rendering for Monaco canvas">
                  <Toggle checked={true} onChange={() => {}} />
                </SettingRow>
                <SettingRow title="Syntax Diagnostics Delay" description="Debounce delay before linting code in ms">
                  <Slider min={100} max={1000} step={100} value={300} onChange={() => {}} unit="ms" />
                </SettingRow>
              </Section>
            )}

            {activeCat === 'experimental' && (
              <Section title="Experimental Features" description="Try cutting edge upcoming PyLite browser features">
                <SettingRow title="Pyodide WebAssembly Engine" description="Enable local Pyodide runtime execution" badge="Preview">
                  <Toggle checked={true} onChange={() => {}} />
                </SettingRow>
                <SettingRow title="AI Code Autocomplete" description="In-editor AI code completion powered by Gemini" badge="Experimental">
                  <Toggle checked={false} onChange={() => {}} />
                </SettingRow>
              </Section>
            )}

            {activeCat === 'about' && (
              <Section title="About PyLite IDE">
                <About />
              </Section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

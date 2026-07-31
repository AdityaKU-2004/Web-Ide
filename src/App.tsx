import React, { useEffect } from 'react';
import { useIDEStore } from './store/useIDEStore';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { IDELayout } from './layouts/IDELayout';
import { loadFilesFromDB, getSettingFromDB } from './services/db';
import { ThemeId } from './types';

export default function App() {
  const { setFiles, setTheme, updateSettings } = useIDEStore();

  // Attach global hotkeys (Ctrl+Shift+P, Ctrl+S, Ctrl+Enter, etc.)
  useKeyboardShortcuts();

  // Hydrate workspace from Dexie IndexedDB on mount
  useEffect(() => {
    async function hydrateDB() {
      const storedFiles = await loadFilesFromDB();
      if (storedFiles && storedFiles.length > 0) {
        setFiles(storedFiles);
      }

      const storedTheme = await getSettingFromDB<ThemeId>('theme', 'vs-dark');
      if (storedTheme) {
        setTheme(storedTheme);
      }

      const storedSettings = await getSettingFromDB('settings', null);
      if (storedSettings) {
        updateSettings(storedSettings);
      }
    }

    hydrateDB();
  }, [setFiles, setTheme, updateSettings]);

  return <IDELayout />;
}

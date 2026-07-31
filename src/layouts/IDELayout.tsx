import React from 'react';
import { useIDEStore } from '../store/useIDEStore';
import { THEMES } from '../constants/themes';
import { Titlebar } from '../components/titlebar/Titlebar';
import { ActivityBar } from '../components/sidebar/ActivityBar';
import { SidebarContainer } from '../components/sidebar/SidebarContainer';
import { TabBar } from '../components/tabs/TabBar';
import { MonacoEditor } from '../components/editor/MonacoEditor';
import { BottomPanel } from '../components/bottom/BottomPanel';
import { RightPanel } from '../components/sidebar/RightPanel';
import { StatusBar } from '../components/statusbar/StatusBar';
import { ToastContainer } from '../components/ui/ToastContainer';
import { CommandPalette } from '../components/commandPalette/CommandPalette';
import { SettingsDialog } from '../components/settings/SettingsDialog';
import { CreateFileDialog } from '../components/dialogs/CreateFileDialog';
import { RenameFileDialog } from '../components/dialogs/RenameFileDialog';
import { DeleteConfirmDialog } from '../components/dialogs/DeleteConfirmDialog';
import { AboutDialog } from '../components/dialogs/AboutDialog';
import { ExportImportDialog } from '../components/dialogs/ExportImportDialog';
import { GlobalErrorBoundary } from '../components/ui/GlobalErrorBoundary';

export const IDELayout: React.FC = () => {
  const { theme: themeId } = useIDEStore();
  const theme = THEMES[themeId] || THEMES['vs-dark'];

  return (
    <GlobalErrorBoundary>
      <div
        className="flex flex-col h-screen w-screen overflow-hidden antialiased select-none font-sans"
        style={{
          backgroundColor: theme.colors.bgApp,
          color: theme.colors.textPrimary,
        }}
      >
        {/* Top Titlebar */}
        <Titlebar />

        {/* Main Workbench Body */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Left Activity Bar (56px) */}
          <ActivityBar />

          {/* Resizable Left Sidebar */}
          <SidebarContainer />

          {/* Center Editor + Bottom Panel Column */}
          <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
            {/* Tab Bar Navigation */}
            <TabBar />

            {/* Code Editor Viewport */}
            <div className="flex-1 relative overflow-hidden flex flex-col">
              <MonacoEditor />
            </div>

            {/* Resizable Bottom Panel (Terminal, Output, Problems, Debug) */}
            <BottomPanel />
          </main>

          {/* Resizable Right Details Panel */}
          <RightPanel />
        </div>

        {/* Bottom Fixed Status Bar */}
        <StatusBar />

        {/* Overlays & Modals */}
        <ToastContainer />
        <CommandPalette />
        <SettingsDialog />
        <CreateFileDialog />
        <RenameFileDialog />
        <DeleteConfirmDialog />
        <AboutDialog />
        <ExportImportDialog />
      </div>
    </GlobalErrorBoundary>
  );
};

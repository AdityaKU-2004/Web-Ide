import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Cpu, Github, Globe, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';

export const AboutDialog: React.FC = () => {
  const { aboutDialogOpen, setAboutDialogOpen, theme: themeId } = useIDEStore();
  const theme = THEMES[themeId] || THEMES['vs-dark'];

  if (!aboutDialogOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md rounded-2xl shadow-2xl border p-6 backdrop-blur-2xl text-center space-y-4"
          style={{
            backgroundColor: theme.colors.bgHeader,
            borderColor: theme.colors.border,
            color: theme.colors.textPrimary,
          }}
        >
          <div className="flex justify-end">
            <button
              onClick={() => setAboutDialogOpen(false)}
              className="p-1 rounded hover:bg-white/10 text-muted-foreground hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="p-3.5 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/30 shadow-xl">
              <Code2 size={42} />
            </div>
            <h2 className="text-xl font-bold tracking-tight">PyLite IDE</h2>
            <p className="text-xs text-sky-400 font-mono bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
              Version 1.0.0 (Browser Extension Edition)
            </p>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            A production-ready React + TypeScript IDE engineered for browser extensions. Designed with VS Code aesthetics, IndexedDB persistence, Pyodide Wasm preparation, and custom theme engines.
          </p>

          <div className="grid grid-cols-2 gap-2 text-left font-mono text-[11px] bg-black/30 p-3 rounded-lg border border-white/5">
            <div className="text-muted-foreground">Framework:</div>
            <div className="text-emerald-300 font-semibold">React 19 + Vite</div>

            <div className="text-muted-foreground">Editor Engine:</div>
            <div className="text-sky-300 font-semibold">Monaco Editor</div>

            <div className="text-muted-foreground">State Management:</div>
            <div className="text-amber-300 font-semibold">Zustand 5</div>

            <div className="text-muted-foreground">Storage Layer:</div>
            <div className="text-indigo-300 font-semibold">Dexie IndexedDB</div>
          </div>

          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => setAboutDialogOpen(false)}
              className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium text-xs transition-colors shadow-lg"
            >
              Close About Panel
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

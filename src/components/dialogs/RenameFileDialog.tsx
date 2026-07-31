import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, X } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';

export const RenameFileDialog: React.FC = () => {
  const {
    renameFileDialog,
    setRenameFileDialog,
    renameFileNode,
    files,
    theme: themeId,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const targetFile = files.find((f) => f.id === renameFileDialog.fileId);
  const [newName, setNewName] = useState('');

  useEffect(() => {
    if (targetFile) {
      setNewName(targetFile.name);
    }
  }, [targetFile]);

  if (!renameFileDialog.isOpen || !targetFile) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    renameFileNode(targetFile.id, newName.trim());
    setRenameFileDialog({ isOpen: false });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-sm rounded-xl shadow-2xl border p-4 backdrop-blur-2xl"
          style={{
            backgroundColor: theme.colors.bgHeader,
            borderColor: theme.colors.border,
            color: theme.colors.textPrimary,
          }}
        >
          <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Edit2 size={16} className="text-sky-400" />
              <span>Rename '{targetFile.name}'</span>
            </div>
            <button
              onClick={() => setRenameFileDialog({ isOpen: false })}
              className="p-1 rounded hover:bg-white/10 text-muted-foreground hover:text-white"
            >
              <X size={15} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">New Name</label>
              <input
                type="text"
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded text-xs text-white focus:outline-none focus:border-sky-500 font-mono"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRenameFileDialog({ isOpen: false })}
                className="px-3 py-1.5 rounded text-xs bg-white/10 hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 rounded text-xs bg-sky-600 hover:bg-sky-500 text-white font-medium transition-colors"
              >
                Rename
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

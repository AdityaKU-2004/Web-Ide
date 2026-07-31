import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { useIDEStore } from '../../store/useIDEStore';
import { THEMES } from '../../constants/themes';

export const DeleteConfirmDialog: React.FC = () => {
  const {
    deleteFileDialog,
    setDeleteFileDialog,
    deleteFileNode,
    files,
    theme: themeId,
  } = useIDEStore();

  const theme = THEMES[themeId] || THEMES['vs-dark'];
  const targetFile = files.find((f) => f.id === deleteFileDialog.fileId);

  if (!deleteFileDialog.isOpen || !targetFile) return null;

  const handleConfirm = () => {
    deleteFileNode(targetFile.id);
    setDeleteFileDialog({ isOpen: false });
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
            <div className="flex items-center gap-2 font-bold text-sm text-rose-400">
              <AlertTriangle size={16} />
              <span>Confirm Deletion</span>
            </div>
            <button
              onClick={() => setDeleteFileDialog({ isOpen: false })}
              className="p-1 rounded hover:bg-white/10 text-muted-foreground hover:text-white"
            >
              <X size={15} />
            </button>
          </div>

          <div className="space-y-3">
            <p className="text-xs text-muted-foreground leading-relaxed">
              Are you sure you want to permanently delete{' '}
              <strong className="text-white font-mono">{targetFile.name}</strong>? This action will remove it from IndexedDB.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteFileDialog({ isOpen: false })}
                className="px-3 py-1.5 rounded text-xs bg-white/10 hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="px-3 py-1.5 rounded text-xs bg-rose-600 hover:bg-rose-500 text-white font-medium transition-colors flex items-center gap-1.5"
              >
                <Trash2 size={13} />
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

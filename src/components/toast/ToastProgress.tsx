import React from 'react';
import { motion } from 'framer-motion';

interface ToastProgressProps {
  duration: number;
  persistent?: boolean;
}

export const ToastProgress: React.FC<ToastProgressProps> = ({ duration, persistent }) => {
  if (persistent || duration <= 0) return null;

  return (
    <motion.div
      initial={{ width: '100%' }}
      animate={{ width: '0%' }}
      transition={{ duration: duration / 1000, ease: 'linear' }}
      className="absolute bottom-0 left-0 h-0.5 bg-white/30"
    />
  );
};

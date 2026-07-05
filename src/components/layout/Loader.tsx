'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 18);
        if (next >= 100) clearInterval(interval);
        return next;
      });
    }, 180);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = 'auto';
        onDone();
      }, 400);
      return () => clearTimeout(t);
    }
  }, [progress, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[10000] bg-bg flex flex-col items-center justify-center"
        >
          <p className="font-display text-sm tracking-[0.4em] text-ink-dim uppercase mb-7">
            AY · .NET Developer
          </p>
          <div className="w-64 h-px bg-white/10 relative overflow-hidden">
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
              className="absolute inset-y-0 left-0 bg-gradient-brand shadow-[0_0_12px_1px_rgba(110,168,255,0.8)]"
            />
          </div>
          <p className="font-mono text-xs text-ink-dimmer mt-4 tracking-[0.15em]">
            {String(Math.floor(progress)).padStart(2, '0')}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'ghost';
}

export function MagneticButton({ children, className, variant = 'primary', href = '#', ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.35, y: y * 0.4 });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.4 }}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-shadow duration-300',
        variant === 'primary'
          ? 'bg-gradient-brand text-white hover:shadow-[0_0_40px_4px_rgba(110,168,255,0.45)]'
          : 'border border-white/15 text-ink hover:border-purple-soft/70 hover:bg-white/[0.04]',
        className
      )}
      {...(props as any)}
    >
      {children}
    </motion.a>
  );
}

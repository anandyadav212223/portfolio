'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface PortraitFrameProps {
  src: string;
  alt: string;
  className?: string;
  round?: boolean;
}

/**
 * Framed portrait with a "wave" animation on the photo.
 * - Desktop (real hover capability): the wave plays only while the cursor is
 *   over the photo, via the `.group:hover` CSS rule in globals.css.
 * - Touch devices (no hover capability, e.g. mobile): there's no hover state
 *   to trigger it, so the `@media (hover: none)` rule in globals.css makes
 *   the wave loop continuously instead, so it never sits static on mobile.
 */
export function PortraitFrame({ src, alt, className, round = false }: PortraitFrameProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${round ? '' : 'animate-floaty'} ${className ?? ''}`}
    >
      {/* glow ring */}
      <div
        className={`absolute bg-gradient-brand opacity-40 blur-2xl ${
          round ? '-inset-1.5 rounded-full' : '-inset-3 rounded-[2.2rem]'
        }`}
      />

      <div
        className={`portrait-wave relative overflow-hidden border border-white/10 shadow-[0_30px_80px_-20px_rgba(61,139,255,0.35)] ${
          round ? 'rounded-full aspect-square' : 'rounded-[2rem] aspect-[4/5]'
        }`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes={round ? '80px' : '(max-width: 768px) 60vw, 380px'}
          className="object-cover grayscale contrast-[1.08] brightness-[0.92]"
        />
        {/* duotone tint to fuse the photo with the dark neon palette */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue/50 via-transparent to-purple/40 mix-blend-color" />
        {!round && <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-bg/10" />}
        <div className={`absolute inset-0 ring-1 ring-inset ring-white/10 ${round ? 'rounded-full' : 'rounded-[2rem]'}`} />
      </div>

      {!round && (
        <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-2">
          <p className="font-mono text-[10px] tracking-[0.15em] text-blue-soft">AY · LUCKNOW</p>
        </div>
      )}
    </motion.div>
  );
}

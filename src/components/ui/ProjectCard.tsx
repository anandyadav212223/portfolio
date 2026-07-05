'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  name: string;
  desc: string;
  softwareUsed: string;
  standards: string;
  index: number;
  icon: React.ReactNode;
  link?: string;
}

export function ProjectCard({ name, desc, softwareUsed, standards, index, icon, link }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.07 }}
      className="glass rounded-[22px] overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_60px_-20px_rgba(61,139,255,0.3)]"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformPerspective: 700 }}
        className="group relative aspect-[4/3] flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue/[0.16] to-purple/[0.1]" />
        <div className="relative transition-transform duration-700 ease-out group-hover:scale-110 w-[46%] text-blue-soft">
          {icon}
        </div>
        <div className="absolute inset-0 flex items-end p-5 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-450">
          <div>
            <h3 className="font-display text-lg text-white mb-1">{name}</h3>
            <p className="text-xs text-ink-dim">{desc}</p>
          </div>
        </div>
      </motion.div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-lg">{name}</h3>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${name}`}
              className="shrink-0 w-8 h-8 rounded-full glass flex items-center justify-center text-blue-soft hover:bg-gradient-brand hover:text-white transition-colors"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
        <p className="text-sm text-ink-dim mb-4 leading-relaxed">{desc}</p>
        <div className="flex flex-wrap gap-2">
          <span className="mono-tag">{softwareUsed}</span>
          <span className="mono-tag border-purple-soft/35">{standards}</span>
        </div>
      </div>
    </motion.div>
  );
}

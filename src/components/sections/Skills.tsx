'use client';

import { Server, LayoutPanelTop, Wrench } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { skillCategories } from '@/lib/data';

const icons: Record<string, React.ElementType> = {
  server: Server,
  'layout-panel': LayoutPanelTop,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative section-pad">
      <div className="absolute w-[500px] h-[500px] rounded-full blur-[100px] bg-purple/[0.14] top-1/4 left-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <SectionHeading eyebrow="Capabilities" title="Technical Skills" />

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const Icon = icons[cat.icon];
            return (
              <GlassCard key={cat.title} delay={i * 0.1} className="p-8">
                <div className="w-11 h-11 rounded-xl glass flex items-center justify-center mb-6 text-blue-soft">
                  <Icon size={20} strokeWidth={1.7} />
                </div>
                <h3 className="font-display text-xl mb-4">{cat.title}</h3>
                <ul className="space-y-2.5 text-sm text-ink-dim">
                  {cat.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

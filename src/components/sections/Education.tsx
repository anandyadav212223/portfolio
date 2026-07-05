'use client';

import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { education } from '@/lib/data';

const icons: Record<string, React.ElementType> = {
  'graduation-cap': GraduationCap,
  award: Award,
  'book-open': BookOpen,
};

export function Education() {
  return (
    <section id="education" className="relative section-pad">
      <div className="absolute w-[420px] h-[420px] rounded-full blur-[100px] bg-blue/[0.16] bottom-0 left-0 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <SectionHeading eyebrow="Academics" title="Education" />

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, i) => {
            const Icon = icons[edu.icon];
            return (
              <GlassCard key={edu.title} delay={i * 0.1} className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl glass flex items-center justify-center text-blue-soft">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>
                  <span className={`mono-tag ${(edu as any).current ? 'border-blue-soft/40' : ''}`}>{edu.year}</span>
                </div>
                <h3 className="font-display text-xl mb-2">{edu.title}</h3>
                <p className="text-sm text-ink-dim mb-1">{edu.org}</p>
                <p className="text-xs text-ink-dimmer font-mono">{edu.meta}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

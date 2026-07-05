'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { experience } from '@/lib/data';

export function Experience() {
  return (
    <section id="experience" className="relative section-pad">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="Career" title="Experience Timeline" />

        <div className="relative pl-10">
          <div className="absolute left-[15px] top-0 bottom-0 w-px bg-gradient-to-b from-blue-soft via-purple-soft to-transparent" />

          {experience.map((exp, i) => (
            <motion.div
              key={exp.role + i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`relative ${i < experience.length - 1 ? 'mb-16' : ''}`}
            >
              <div
                className="absolute -left-[34px] top-2 w-3 h-3 rounded-full bg-bg border-2"
                style={{
                  borderColor: exp.current ? '#6ea8ff' : '#c4a8ff',
                  boxShadow: `0 0 0 4px ${exp.current ? 'rgba(61,139,255,0.12)' : 'rgba(155,107,255,0.12)'}, 0 0 16px ${exp.current ? 'rgba(61,139,255,0.6)' : 'rgba(155,107,255,0.6)'}`,
                }}
              />
              <span className={`mono-tag mb-4 inline-block ${exp.current ? 'border-blue-soft/40' : ''}`}>
                {exp.current ? `CURRENT · ${exp.period}` : exp.period.toUpperCase()}
              </span>
              <div className="glass rounded-2xl p-8 md:p-10 transition-shadow duration-500 hover:border-blue-soft/40 hover:shadow-[0_20px_60px_-20px_rgba(61,139,255,0.25)]">
                <h3 className="font-display text-2xl md:text-3xl">{exp.role}</h3>
                <p className={`font-mono text-sm mt-2 ${exp.current ? 'text-blue-soft' : 'text-purple-soft'}`}>
                  {exp.org}
                  {exp.location ? ` · ${exp.location}` : ''}
                </p>
                <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {exp.responsibilities.map((r) => (
                    <div key={r} className="flex items-center gap-2 text-ink-dim text-sm">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: exp.current ? '#6ea8ff' : '#c4a8ff' }}
                      />
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

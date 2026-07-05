'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Counter } from '@/components/ui/Counter';
import { stats } from '@/lib/data';

export function About() {
  return (
    <section id="about" className="relative section-pad">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-16">
        <div className="md:col-span-5">
          <SectionHeading
            eyebrow="Profile"
            title={
              <>
                Turning ideas into <span className="text-gradient">clean, working software.</span>
              </>
            }
          />
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-ink-dim leading-relaxed -mt-10"
          >
            I&apos;m a .NET Developer who enjoys the full journey of building a web application —
            from structuring backend logic in C# and ASP.NET Core, to shaping a responsive, polished
            interface on the frontend. I care about clean code, clear structure, and interfaces that
            feel effortless to use.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 text-ink-dim leading-relaxed"
          >
            My background started in frontend development — building responsive, cross-browser
            interfaces — and has since grown into full-stack work with the .NET ecosystem, databases,
            and real, live-deployed projects.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <span className="mono-tag">B.Tech CSE — GCRG, Lucknow (3rd Year)</span>
            <span className="mono-tag">Based in Lucknow, UP</span>
          </motion.div>
        </div>

        <div className="md:col-span-7 grid grid-cols-2 gap-5">
          {stats.map((stat, i) => (
            <GlassCard key={stat.label} delay={i * 0.08} className="p-8">
              <Counter target={stat.value} suffix={stat.suffix} className="font-display text-5xl text-gradient" />
              <p className="mt-3 text-sm text-ink-dim font-mono tracking-wide uppercase">{stat.label}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

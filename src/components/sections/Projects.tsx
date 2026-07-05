'use client';

import { SectionHeading } from '@/components/shared/SectionHeading';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { projects } from '@/lib/data';

const icons: React.ReactNode[] = [
  // School Management System
  <svg key="0" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={1.4}>
    <path d="M50 12 L10 32 L50 52 L90 32 Z M25 40 V65 Q50 78 75 65 V40 M50 52 V88" />
  </svg>,
  // Myntra Clone
  <svg key="1" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={1.4}>
    <path d="M20 20 L20 85 M80 20 L80 85 M20 20 Q50 45 80 20" />
  </svg>,
  // Blinkit Clone
  <svg key="2" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={1.4}>
    <path d="M55 8 L20 55 H45 L40 92 L80 42 H53 Z" />
  </svg>,
  // Personal Portfolio
  <svg key="3" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={1.4}>
    <rect x="15" y="20" width="70" height="60" rx="4" />
    <path d="M15 35 H85 M30 20 V80" />
  </svg>,
];

export function Projects() {
  return (
    <section id="projects" className="relative section-pad">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="Selected Work" title="Projects" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.name}
              name={p.name}
              desc={p.desc}
              softwareUsed={p.softwareUsed}
              standards={p.standards}
              index={i}
              icon={icons[i]}
              link={(p as any).link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

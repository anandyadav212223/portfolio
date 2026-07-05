'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Mail, Linkedin, Phone, ArrowDown, ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ParticleField } from '@/components/ui/ParticleField';
import { PortraitFrame } from '@/components/ui/PortraitFrame';
import { profile } from '@/lib/data';
import { useMousePosition } from '@/hooks/useMousePosition';

const DevScene = dynamic(() => import('@/components/ui/DevScene').then((m) => m.DevScene), {
  ssr: false,
});

function useTypewriter(phrases: string[]) {
  const [text, setText] = useState('');

  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = phrases[phraseIdx];
      if (!deleting) {
        charIdx++;
        setText(current.slice(0, charIdx));
        if (charIdx === current.length) {
          deleting = true;
          timeout = setTimeout(tick, 1800);
          return;
        }
      } else {
        charIdx--;
        setText(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 28 : 48);
    };
    timeout = setTimeout(tick, 400);
    return () => clearTimeout(timeout);
  }, [phrases]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(profile.taglines);
  const mouse = useMousePosition();

  const orb1X = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const orb1Y = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });

  useEffect(() => {
    orb1X.set(mouse.nx * 30);
    orb1Y.set(mouse.ny * 30);
  }, [mouse, orb1X, orb1Y]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 48 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="absolute w-[420px] h-[420px] rounded-full blur-[90px] bg-blue/[0.22] -top-10 -left-10 animate-floaty"
      />
      <div className="absolute w-[460px] h-[460px] rounded-full blur-[90px] bg-purple/[0.2] -bottom-20 -right-10 animate-floaty [animation-delay:2s]" />
      <ParticleField />

      <div className="hidden lg:block absolute right-[-4%] top-0 h-full w-[42%] opacity-30 pointer-events-none">
        <DevScene />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto px-6 md:px-10 w-full relative z-10 pt-24 lg:pt-0 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center"
      >
      <div>
        <motion.div variants={item} className="lg:hidden mb-6">
          <PortraitFrame src={profile.photoUrl} alt={profile.name} className="w-20" round />
        </motion.div>

        <motion.p variants={item} className="eyebrow mb-6">
          .NET DEVELOPER · FULL-STACK WEB DEVELOPMENT
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display font-medium leading-[0.95] tracking-tight text-[15vw] lg:text-[5.4vw]"
        >
          <span className="block">ANAND</span>
          <span className="block text-gradient">YADAV</span>
        </motion.h1>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
          <span className="mono-tag">.NET DEVELOPER</span>
          <span className="mono-tag border-purple-soft/35">{profile.company.toUpperCase()}</span>
        </motion.div>

        <motion.p variants={item} className="mt-8 max-w-xl text-lg md:text-xl text-ink-dim font-light min-h-[1.6em]">
          {typed}
          <span className="inline-block w-[2px] h-[1.1em] bg-blue-soft align-middle animate-pulse ml-1" />
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton href={profile.resumeUrl} download>
            Download Resume <ArrowDown size={16} />
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            Contact Me <ArrowRight size={16} />
          </MagneticButton>
        </motion.div>

        <motion.div variants={item} className="mt-10 flex items-center gap-4">
          <SocialLink href={`mailto:${profile.email}`} label="Email">
            <Mail size={17} />
          </SocialLink>
          <SocialLink href={profile.linkedin} label="LinkedIn">
            <Linkedin size={17} />
          </SocialLink>
          <SocialLink href={profile.phoneHref} label="Phone">
            <Phone size={17} />
          </SocialLink>
        </motion.div>
      </div>

      <div className="hidden lg:flex justify-center">
        <PortraitFrame src={profile.photoUrl} alt={profile.name} className="w-[320px] xl:w-[380px]" />
      </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-ink-dimmer">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-blue-soft to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: ['0%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
            className="absolute top-0 left-0 w-full h-3 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      whileHover={{ y: -4, scale: 1.05 }}
      className="w-[42px] h-[42px] rounded-full border border-white/[0.09] flex items-center justify-center text-ink-dim hover:text-white hover:border-transparent hover:bg-gradient-brand transition-colors duration-300"
    >
      {children}
    </motion.a>
  );
}

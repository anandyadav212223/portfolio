'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, Phone } from 'lucide-react';
import { profile } from '@/lib/data';

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.09] py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.a
          whileHover={{ scale: 1.05 }}
          href="#home"
          className="font-display text-xl tracking-widest"
        >
          AY<span className="text-blue-soft">.</span>
        </motion.a>

        <div className="flex items-center gap-4">
          <SocialIcon href={`mailto:${profile.email}`} label="Email">
            <Mail size={15} />
          </SocialIcon>
          <SocialIcon href={profile.linkedin} label="LinkedIn">
            <Linkedin size={15} />
          </SocialIcon>
          <SocialIcon href={profile.phoneHref} label="Phone">
            <Phone size={15} />
          </SocialIcon>
        </div>

        <p className="text-xs text-ink-dimmer font-mono">© 2026 ANAND YADAV. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      whileHover={{ y: -4, scale: 1.05 }}
      className="w-10 h-10 rounded-full border border-white/[0.09] flex items-center justify-center text-ink-dim hover:text-white hover:border-transparent hover:bg-gradient-brand transition-colors duration-300"
    >
      {children}
    </motion.a>
  );
}

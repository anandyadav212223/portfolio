'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MobileMenu } from './MobileMenu';

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);

    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive('#' + entry.target.id);
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass-strong' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between py-5">
          <a href="#home" className="font-display font-semibold tracking-widest text-sm md:text-base">
            AY<span className="text-blue-soft">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 font-mono text-[13px] tracking-wide">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-gradient-brand after:transition-all after:duration-300 ${
                  active === link.href
                    ? 'text-white after:w-full'
                    : 'text-ink-dim after:w-0 hover:text-white hover:after:w-full'
                }`}
              >
                {link.label.toUpperCase()}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex border border-white/15 rounded-full px-5 py-2 text-xs font-mono tracking-wide hover:border-purple-soft/70 hover:bg-white/[0.04] transition-colors"
          >
            LET&apos;S TALK
          </a>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={links} />
    </>
  );
}

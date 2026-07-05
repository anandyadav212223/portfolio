'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin, Send, Check } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { profile } from '@/lib/data';

type Status = 'idle' | 'sending' | 'sent';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => {
        setStatus('idle');
        e.currentTarget.reset();
      }, 2200);
    }, 1100);
  };

  return (
    <section id="contact" className="relative section-pad">
      <div className="grid-bg absolute inset-0" style={{ maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, black 30%, transparent 90%)' }} />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative grid md:grid-cols-2 gap-16">
        <div>
          <SectionHeading
            eyebrow="Get In Touch"
            title={
              <>
                Let&apos;s build something <span className="text-gradient">great</span> together.
              </>
            }
          />
          <p className="text-ink-dim mb-10 max-w-md -mt-10">
            Open to .NET development, full-stack web projects and frontend collaborations.
          </p>

          <div className="space-y-5">
            <ContactRow icon={<Mail size={18} strokeWidth={1.7} />} label="EMAIL">
              <a href={`mailto:${profile.email}`} className="hover:text-blue-soft transition-colors">
                {profile.email}
              </a>
            </ContactRow>
            <ContactRow icon={<Phone size={18} strokeWidth={1.7} />} label="PHONE" accent="purple">
              <a href={profile.phoneHref} className="hover:text-blue-soft transition-colors">
                {profile.phone}
              </a>
            </ContactRow>
            <ContactRow icon={<Linkedin size={18} />} label="LINKEDIN">
              <a href={profile.linkedin} className="hover:text-blue-soft transition-colors">
                linkedin.com/in/anand-yadav
              </a>
            </ContactRow>
            <ContactRow icon={<MapPin size={18} strokeWidth={1.7} />} label="LOCATION" accent="purple">
              <span>{profile.location}</span>
            </ContactRow>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="glass rounded-2xl p-8 md:p-10"
        >
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <Field label="NAME" placeholder="Your name" type="text" required />
            <Field label="EMAIL" placeholder="you@company.com" type="email" required />
          </div>
          <div className="mb-5">
            <Field label="SUBJECT" placeholder="Project inquiry" type="text" />
          </div>
          <div className="mb-7">
            <label className="text-xs font-mono text-ink-dimmer block mb-2">MESSAGE</label>
            <textarea
              required
              rows={4}
              placeholder="Tell me about the structure..."
              className="w-full rounded-xl border border-white/[0.09] px-4 py-3 text-sm text-white bg-white/[0.03] resize-none focus:outline-none focus:border-blue-soft focus:shadow-[0_0_0_3px_rgba(61,139,255,0.15)] transition-shadow"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={status !== 'idle'}
            className="w-full rounded-full py-4 text-sm flex items-center justify-center gap-2 bg-gradient-brand text-white font-semibold transition-shadow hover:shadow-[0_0_40px_4px_rgba(110,168,255,0.45)] disabled:opacity-80"
          >
            {status === 'idle' && (
              <>
                Send Message <Send size={16} />
              </>
            )}
            {status === 'sending' && 'Sending...'}
            {status === 'sent' && (
              <>
                Message Sent <Check size={16} />
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  children,
  accent = 'blue',
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  accent?: 'blue' | 'purple';
}) {
  return (
    <div className="flex items-center gap-4">
      <div
        className={`w-11 h-11 rounded-xl glass flex items-center justify-center shrink-0 ${
          accent === 'blue' ? 'text-blue-soft' : 'text-purple-soft'
        }`}
      >
        {icon}
      </div>
      <div>
        <p className="text-xs font-mono text-ink-dimmer">{label}</p>
        <p className="text-ink">{children}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type,
  required,
}: {
  label: string;
  placeholder: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-mono text-ink-dimmer block mb-2">{label}</label>
      <input
        required={required}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/[0.09] px-4 py-3 text-sm text-white bg-white/[0.03] focus:outline-none focus:border-blue-soft focus:shadow-[0_0_0_3px_rgba(61,139,255,0.15)] transition-shadow"
      />
    </div>
  );
}

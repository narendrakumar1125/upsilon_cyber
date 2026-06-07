'use client';

import { brand, certifications, navLinks, services } from '@/data/enterprise-content';
import { motion } from 'framer-motion';
import { Linkedin, Mail, MapPin, Phone, Shield, Twitter, Youtube } from 'lucide-react';
import Link from 'next/link';
import { FormEvent, ReactNode, useState } from 'react';

const social = [
  { label: 'LinkedIn', icon: Linkedin, href: '#' },
  { label: 'X', icon: Twitter, href: '#' },
  { label: 'YouTube', icon: Youtube, href: '#' },
];

export default function EnterpriseFooter() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const onNewsletter = (e: FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-violet-200/20 bg-gradient-to-b from-[#1a0820] via-[#24122d] to-[#110517] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:52px_52px] opacity-20" aria-hidden />
      <motion.div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-200/50 to-transparent"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4"
          >
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-200/20 bg-white/10 text-violet-100 shadow-md shadow-black/20">
                <Shield className="h-5 w-5" aria-hidden />
              </span>
              <span className="font-display text-xl font-bold text-white">{brand.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-violet-50">{brand.tagline}</p>
            <p className="mt-4 text-sm text-violet-100">
              Enterprise MSSP delivering managed SOC, MDR, cloud security, and incident response worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              {social.map(({ label, icon: Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-200/30 bg-white/10 text-violet-50 shadow-sm transition hover:border-violet-100/60 hover:bg-white/15 hover:text-white"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <FooterLinkGroup title="Quick Links">
            {navLinks.map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
            <li>
              <FooterLink href="/careers">Careers</FooterLink>
            </li>
            <li>
              <FooterLink href="/case-studies">Case Studies</FooterLink>
            </li>
          </FooterLinkGroup>

          <FooterLinkGroup title="Services" className="lg:col-span-3" delay={0.1}>
            {services.slice(0, 7).map((s) => (
              <li key={s.id}>
                <FooterLink href={`/services/${s.id}`}>{s.title}</FooterLink>
              </li>
            ))}
          </FooterLinkGroup>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-3"
          >
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-violet-100">Contact</h4>
            <ul className="space-y-3 text-sm text-violet-50">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200" aria-hidden />
                {brand.address}
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 shrink-0 text-cyan-200" aria-hidden />
                <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:text-white">
                  {brand.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="h-4 w-4 shrink-0 text-cyan-200" aria-hidden />
                <a href={`mailto:${brand.email}`} className="hover:text-white">
                  {brand.email}
                </a>
              </li>
            </ul>

            <h4 className="mb-3 mt-8 text-xs font-bold uppercase tracking-widest text-violet-100">Newsletter</h4>
            <form onSubmit={onNewsletter} className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                required
                className="flex-1 rounded-lg border border-violet-200/20 bg-white/95 px-3 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-200/30"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-lg bg-gradient-to-r from-violet-100 to-cyan-100 px-4 py-2.5 text-sm font-bold text-[#1a0820] shadow-md shadow-black/20"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>

        <div className="my-12">
          <h4 className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-violet-100">
            Certifications & Compliance
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((c) => (
              <motion.span
                key={c.id}
                whileHover={{ y: -3, scale: 1.03 }}
                className="cert-badge-sm rounded-lg border border-violet-200/25 bg-white px-4 py-2 text-xs font-bold text-[#1a0820] shadow-sm hover:border-cyan-100/60"
              >
                {c.name}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-violet-200/30 to-transparent" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-violet-100">
            (c) {year} {brand.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-violet-100">
            <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
            <FooterLink href="/terms-conditions">Terms of Service</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  children,
  className = 'lg:col-span-2',
  delay = 0.05,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={className}
    >
      <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-violet-100">{title}</h4>
      <ul className="space-y-2.5">{children}</ul>
    </motion.div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link-underline text-sm text-violet-50 transition hover:text-white">
      {children}
    </Link>
  );
}

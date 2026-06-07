'use client';

import { brand, navLinks } from '@/data/enterprise-content';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Shield, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import AuthButton from './AuthButton';
import ThemeToggle from './ThemeToggle';

const homeSections = [
  { id: 'services', label: 'Services' },
  { id: 'soc', label: 'SOC' },
  { id: 'industries', label: 'Industries' },
  { id: 'resources', label: 'Resources' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;
    const observers: IntersectionObserver[] = [];
    homeSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isHome = pathname === '/';

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white shadow-lg shadow-slate-200/40'
            : 'border-b border-transparent bg-white/95'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[4.25rem] lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-gradient-to-br from-brand-light to-brand-light text-brand-primary shadow-sm"
            >
              <Shield className="h-5 w-5" aria-hidden />
            </motion.span>
            <span className="font-display text-lg font-bold text-slate-900 lg:text-xl">{brand.name}</span>
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {navLinks.map((link) => {
              const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  className={`link-underline rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active ? 'text-brand-primary' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="ml-2">
              <Link
                href="/contact?type=assessment"
                prefetch
                className="inline-flex items-center rounded-xl bg-gradient-to-r from-brand-primary to-brand-primary-hover px-4 py-2 text-sm font-bold text-white shadow-md shadow-brand-primary/15/80"
              >
                Book Assessment
              </Link>
            </motion.div>
            <div className="ml-2 flex items-center gap-2">
              <ThemeToggle />
              <AuthButton />
            </div>
          </nav>

          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 xl:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-slate-200 bg-white px-4 py-6 shadow-xl xl:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-slate-700 hover:bg-brand-light"
                >
                  {link.label}
                </Link>
              ))}
              {isHome &&
                homeSections.map(({ id, label }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-lg px-3 py-2.5 ${activeSection === id ? 'bg-brand-light text-brand-primary' : 'text-slate-600'}`}
                  >
                    {label}
                  </a>
                ))}
              <Link
                href="/contact"
                prefetch
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-xl bg-gradient-to-r from-brand-primary to-brand-primary-hover py-3 text-center font-bold text-white"
              >
                Book Assessment
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
};

const variants = {
  primary:
    'relative overflow-hidden bg-brand-gradient text-white shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/35',
  outline:
    'border border-brand-border bg-white text-brand-text-dark shadow-sm hover:border-brand-primary hover:bg-brand-light',
  ghost: 'text-brand-primary hover:bg-brand-light',
};

export default function PremiumButton({ href, children, variant = 'primary', className = '' }: Props) {
  return (
    <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} className="inline-block">
      <Link
        href={href}
        className={`group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition ${variants[variant]} ${className}`}
      >
        <span className="relative z-10">{children}</span>
      </Link>
    </motion.div>
  );
}

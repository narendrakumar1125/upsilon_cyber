'use client';

import { brand } from '@/data/enterprise-content';
import { AnimatePresence, motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 1200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-border bg-brand-light text-brand-primary shadow-lg shadow-brand-primary/10"
          >
            <Shield className="h-8 w-8" aria-hidden />
          </motion.div>
          <p className="mt-6 font-display text-lg font-bold text-slate-900">{brand.name}</p>
          <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-hover"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

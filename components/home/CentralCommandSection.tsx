'use client';

import { centralCommand } from '@/data/site-content';
import { AnimateOnScroll } from '@/components/motion/MotionComponents';
import { motion } from 'framer-motion';
import { LayoutDashboard } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CentralCommandSection() {
  return (
    <section id="central-command" className="relative overflow-hidden bg-[#061018] py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(20,184,166,0.12),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <AnimateOnScroll animation="fadeInLeft">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">{centralCommand.eyebrow}</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">{centralCommand.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-400">{centralCommand.description}</p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center rounded-lg bg-teal-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-400"
              >
                {centralCommand.cta}
              </Link>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fadeInRight" delay={0.15}>
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-teal-500/20 shadow-2xl shadow-teal-950/30">
                <Image
                  src={centralCommand.image}
                  alt="Upsilon Central Command security dashboard"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061018]/90 via-[#061018]/20 to-transparent" />
                <motion.div
                  className="absolute left-4 top-4 flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/90 px-3 py-2 backdrop-blur"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <LayoutDashboard className="h-4 w-4 text-teal-400" aria-hidden />
                  <span className="text-xs font-semibold text-white">Unified Command View</span>
                </motion.div>
              </div>
            </motion.div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

'use client';

import { resources } from '@/data/enterprise-content';
import ScrollReveal from '@/components/enterprise/ui/ScrollReveal';
import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import Link from 'next/link';

export default function ResourcesSection() {
  return (
    <section id="resources" className="relative overflow-hidden bg-[#1a0820] py-14 text-white sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:54px_54px] opacity-25" />
      <motion.div
        className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-200 to-transparent"
        animate={{ x: ['-35%', '35%', '-35%'] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 right-0 h-px w-full bg-gradient-to-r from-transparent via-violet-200 to-transparent"
        animate={{ x: ['30%', '-30%', '30%'] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-100">Resources</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Insights for modern security teams
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-violet-50">
            Threat research, advisories, and compliance guidance from Upsilon analysts, written for security leaders who need clear next steps.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {resources.map((resource, index) => (
            <ScrollReveal key={resource.title} delay={index * 0.06}>
              <Link href={resource.href} className="group block h-full">
                <article className="relative h-full overflow-hidden rounded-lg border border-violet-200/25 bg-white p-5 text-slate-950 shadow-xl shadow-black/20 transition duration-300 group-hover:-translate-y-1 group-hover:border-cyan-100">
                  <motion.div
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-primary to-brand-link"
                    initial={{ scaleX: 0, transformOrigin: 'left' }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: index * 0.08 }}
                  />
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary ring-1 ring-brand-border">
                      <FileText className="h-5 w-5" aria-hidden />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">{resource.type}</span>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950">{resource.title}</h3>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{resource.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-primary transition group-hover:gap-3 group-hover:text-brand-primary-hover">
                    Read more
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </article>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <p className="mt-7 text-center">
          <Link href="/resources" className="inline-flex items-center gap-2 rounded-lg border border-violet-100/40 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10">
            View all resources
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}

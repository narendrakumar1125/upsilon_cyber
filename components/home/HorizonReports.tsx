'use client';

import { horizonReports } from '@/data/site-content';
import { AnimateOnScroll } from '@/components/motion/MotionComponents';
import { FileText } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function HorizonReports() {
  return (
    <section id="horizon-reports" className="bg-[#0a1520] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-gradient-to-br from-slate-900/80 to-slate-950">
          <div className="grid lg:grid-cols-2">
            <AnimateOnScroll animation="fadeInLeft" className="p-10 sm:p-14">
              <FileText className="h-10 w-10 text-teal-400" aria-hidden />
              <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">{horizonReports.title}</h2>
              <p className="mt-4 text-lg text-slate-400">{horizonReports.description}</p>
              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-lg border border-teal-500/50 bg-teal-500/10 px-6 py-3 text-sm font-bold text-teal-300 transition hover:bg-teal-500/20"
              >
                {horizonReports.cta}
              </Link>
            </AnimateOnScroll>
            <div className="relative min-h-[280px] lg:min-h-full">
              <Image
                src={horizonReports.image}
                alt="Healthcare cybersecurity horizon report"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a1520] via-transparent to-transparent lg:from-[#0f172a]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

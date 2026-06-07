'use client';

import { advisoryServices, threatDefenseServices } from '@/data/site-content';
import { AnimateOnScroll } from '@/components/motion/MotionComponents';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Stethoscope } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const pillars = [
  {
    id: 'advisory',
    eyebrow: 'Advisory',
    title: 'Services',
    subtitle: 'Healthcare-specific expertise to help you enhance cybersecurity and protect patient data.',
    icon: Stethoscope,
    services: advisoryServices,
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    accent: 'from-teal-500/20 to-cyan-500/5',
    border: 'border-teal-500/30',
  },
  {
    id: 'threat-defense',
    eyebrow: 'Threat',
    title: 'Defense',
    subtitle: '24/7 cybersecurity to safeguard your healthcare organization, day and night.',
    icon: Shield,
    services: threatDefenseServices,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
    accent: 'from-cyan-500/20 to-blue-500/5',
    border: 'border-cyan-500/30',
  },
];

export default function ServicePillars() {
  return (
    <section className="bg-[#061018] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {pillars.map((pillar, index) => (
          <AnimateOnScroll key={pillar.id} animation="fadeInUp" delay={index * 0.1}>
            <div
              className={`mb-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
              }`}
            >
              <div className={`relative overflow-hidden rounded-2xl border ${pillar.border} bg-gradient-to-br ${pillar.accent} p-1`}>
                <div className="relative aspect-[16/11] overflow-hidden rounded-[14px]">
                  <Image src={pillar.image} alt={pillar.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#061018]/80 via-transparent to-transparent" />
                </div>
              </div>

              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-400">{pillar.eyebrow}</span>
                  <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">{pillar.title}</h2>
                </div>
                <p className="mt-4 text-lg text-slate-400">{pillar.subtitle}</p>

                <ul className="mt-8 space-y-3">
                  {pillar.services.map((service, i) => (
                    <motion.li
                      key={service.id}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        href={service.href}
                        className="group flex items-center justify-between rounded-lg border border-transparent px-3 py-2.5 text-slate-300 transition hover:border-slate-700 hover:bg-slate-900/60 hover:text-white"
                      >
                        <span className="text-sm font-medium sm:text-base">{service.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 text-teal-400" aria-hidden />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <Link
                  href="/services"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-teal-400 transition hover:text-teal-300"
                >
                  Explore All
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}

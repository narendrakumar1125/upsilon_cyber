'use client';

import TrustCertifications from '@/components/enterprise/ui/TrustCertifications';
import PremiumButton from '@/components/enterprise/ui/PremiumButton';
import CyberBackground from '@/components/enterprise/ui/CyberBackground';
import {
  aboutCta,
  aboutHero,
  aboutIndustries,
  aboutStats,
  leadership,
  missionVision,
  ourStory,
  values,
  whatWeDo,
  whyChooseAbout,
  workflowNarrative,
  workflowSteps,
} from '@/data/about-content';
import { brand } from '@/data/enterprise-content';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Search,
  Shield,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const workflowIcons = [Search, Zap, Shield, Target, Sparkles];

function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  const isDec = value % 1 !== 0;

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
        {isDec ? display.toFixed(1) : Math.floor(display)}
        <span className="text-brand-primary">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-slate-600">{label}</p>
    </div>
  );
}

export default function AboutPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-light/80 to-brand-body pb-20 pt-28 lg:pt-32">
        <CyberBackground variant="light" />
        <div className="hero-mesh-light pointer-events-none absolute inset-0" aria-hidden />
        {[...Array(10)].map((_, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute h-1 w-1 rounded-full bg-brand-primary/40"
            style={{ left: `${8 + i * 9}%`, top: `${18 + (i % 4) * 15}%` }}
            animate={{ y: [0, -10, 0], opacity: [0.25, 0.65, 0.25] }}
            transition={{ duration: 4 + i * 0.2, repeat: Infinity, delay: i * 0.15 }}
            aria-hidden
          />
        ))}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">{aboutHero.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {aboutHero.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">{aboutHero.description}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-12"
          >
            <TrustCertifications variant="grid" title="Compliance & certifications" />
          </motion.div>
        </div>
      </section>

      <TrustCertifications variant="marquee" />

      {/* Our Story — timeline */}
      <section className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            {ourStory.title}
          </motion.h2>
          <div className="relative mt-12">
            <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-brand-primary via-brand-primary-light to-transparent md:left-8 md:block" aria-hidden />
            <div className="space-y-10">
              {ourStory.paragraphs.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="relative md:pl-20"
                >
                  <span className="absolute left-0 top-1.5 hidden h-4 w-4 rounded-full border-4 border-white bg-brand-primary shadow-md shadow-brand-primary/15 md:left-6 md:block" />
                  <p className="text-lg leading-relaxed text-slate-600">{p}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-brand-border bg-gradient-to-r from-brand-light/50 via-white to-brand-light/50 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-10 px-4 sm:px-6 lg:grid-cols-4">
          {aboutStats.map((s) => (
            <AnimatedCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-slate-50/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Leadership</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">Meet our team</h2>
          </motion.div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {leadership.map((person, i) => (
              <motion.article
                key={person.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-8 shadow-lg shadow-slate-200/50 transition-shadow hover:shadow-xl hover:shadow-brand-primary/10/80"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary-hover text-2xl font-bold text-white shadow-lg shadow-brand-primary/30/40">
                  {person.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">{person.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-primary">{person.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{person.bio}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-start">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">What We Do</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">Core Services</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{whatWeDo.intro}</p>
              <p className="mt-4 text-slate-600">{whatWeDo.closing}</p>
            </motion.div>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
              className="grid gap-3 sm:grid-cols-2"
            >
              {whatWeDo.services.map((s) => (
                <motion.li
                  key={s}
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  className="flex items-start gap-3 rounded-xl border border-brand-border bg-brand-light/50 px-4 py-3 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden />
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-light via-white to-brand-light py-20">
        <CyberBackground variant="light" />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {[
            { title: 'Our Mission', text: missionVision.mission },
            { title: 'Our Vision', text: missionVision.vision },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-lg border border-brand-border bg-white p-8 shadow-xl shadow-brand-primary/10"
            >
              <h3 className="font-display text-xl font-bold text-slate-900">{card.title}</h3>
              <p className="mt-4 leading-relaxed text-slate-600">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center font-display text-3xl font-bold text-slate-900">
            Our Values
          </motion.h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-md shadow-slate-100/80"
              >
                <h3 className="font-display text-lg font-bold text-slate-900">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-slate-50/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-slate-900">Why Organizations Choose Upsilon Cyber Defense</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {whyChooseAbout.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                <span className="text-slate-700">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Workflow */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1a0820] to-[#2d2535] py-20 text-white">
        <div className="cyber-grid-animated pointer-events-none absolute inset-0 opacity-30" aria-hidden />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-primary-light">Security Workflow</p>
          <h2 className="mt-3 text-center font-display text-2xl font-bold sm:text-3xl">
            Detect → Analyze → Respond → Recover → Improve
          </h2>
          <div className="mt-14 flex flex-col items-stretch justify-between gap-4 lg:flex-row">
            {workflowSteps.map((w, i) => {
              const Icon = workflowIcons[i] ?? Shield;
              return (
                <motion.div
                  key={w.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                className="relative flex-1 rounded-lg border border-white/10 bg-white/[0.06] p-6"
                >
                  {i < workflowSteps.length - 1 && (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-brand-link lg:block" aria-hidden />
                  )}
                  <Icon className="mb-3 h-8 w-8 text-brand-link" aria-hidden />
                  <h3 className="font-display text-lg font-bold">{w.step}</h3>
                  <p className="mt-2 text-sm text-slate-300">{w.description}</p>
                </motion.div>
              );
            })}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-slate-300">{workflowNarrative}</p>
          <div className="mt-10 flex justify-center">
            <TrustCertifications variant="compact" />
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-slate-900">Industries We Support</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutIndustries.map((ind, i) => (
              <motion.div
                key={ind}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="rounded-xl border border-brand-border bg-gradient-to-br from-white to-brand-light/80 p-5 text-center font-semibold text-slate-800 shadow-sm"
              >
                {ind}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-brand-primary via-brand-primary-hover to-[#7c3f8a] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center text-white sm:px-6">
          <h2 className="font-display text-3xl font-bold">{aboutCta.title}</h2>
          <p className="mt-4 text-lg text-white/85">{aboutCta.description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PremiumButton href="/contact" className="!bg-white !text-brand-primary !shadow-xl">
              {aboutCta.button} →
            </PremiumButton>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-white/85">
            <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4" /> {brand.email}
            </a>
            <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4" /> {brand.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {brand.address}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

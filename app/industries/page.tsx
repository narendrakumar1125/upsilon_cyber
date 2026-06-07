'use client';

import EnterpriseFooter from '@/components/enterprise/layout/EnterpriseFooter';
import {
  CounterMetric,
  EnterpriseCard,
  EnterprisePage,
  EnterpriseSection,
  PrimaryLink,
  SectionIntro,
  SharpGrid,
} from '@/components/enterprise/ui/EnterprisePrimitives';
import { getIcon } from '@/components/enterprise/ui/icon-map';
import Navbar from '@/components/Navbar';
import { industries } from '@/data/enterprise-content';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ClipboardCheck, Eye, ShieldCheck, Target, Timer } from 'lucide-react';
import Link from 'next/link';

const industryDetail: Record<string, { challenges: string[]; solutions: string[] }> = {
  financial: { challenges: ['Fraud', 'Compliance', 'Third-party risk'], solutions: ['MDR', 'SIEM', 'Threat Intelligence'] },
  saas: { challenges: ['Identity abuse', 'Cloud misconfiguration', 'Customer trust'], solutions: ['Cloud Security', 'Zero Trust', 'Security Automation'] },
  manufacturing: { challenges: ['OT exposure', 'Ransomware', 'Supply chain risk'], solutions: ['Attack Surface Monitoring', 'Incident Response', 'Network Detection'] },
  retail: { challenges: ['Payment security', 'Account takeover', 'Peak-season attacks'], solutions: ['PCI Support', 'MDR', 'Vulnerability Management'] },
  government: { challenges: ['Data sensitivity', 'Legacy systems', 'Regulatory oversight'], solutions: ['Compliance Risk', 'SOC Monitoring', 'Incident Response'] },
  education: { challenges: ['Ransomware', 'Open networks', 'Identity sprawl'], solutions: ['MDR', 'Awareness Training', 'Endpoint Defense'] },
  healthcare: { challenges: ['Clinical uptime', 'HIPAA', 'Medical device risk'], solutions: ['Managed SOC', 'Device Security', 'Incident Response'] },
  startups: { challenges: ['Lean teams', 'Investor diligence', 'Cloud speed'], solutions: ['vCISO', 'Cloud Security', 'SOC 2 Readiness'] },
};

const chooseUs = [
  ['Threat models by sector', 'Industry-specific playbooks based on business operations, attacker behavior, and compliance demands.', Target],
  ['24/7 operational coverage', 'Continuous monitoring and response support for critical environments and regulated workloads.', Timer],
  ['Compliance-led reporting', 'Evidence, controls, and executive reporting aligned with the frameworks your industry expects.', ClipboardCheck],
  ['Enterprise visibility', 'Clear views across cloud, identity, endpoint, network, SaaS, and third-party security signals.', Eye],
];

export default function IndustriesPage() {
  return (
    <EnterprisePage>
      <Navbar />
      <section className="relative overflow-hidden border-b border-brand-border bg-[#f6f1f7] pt-28">
        <SharpGrid />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Industries</p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Sector-specific cybersecurity for regulated and high-risk teams
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Industry playbooks, compliance alignment, and threat models tailored to how your organization operates.
          </p>
        </div>
      </section>

      <EnterpriseSection className="bg-[#f8f7fa]">
        <SectionIntro eyebrow="Industry Showcase" title="Security programs built around sector-specific risk" />
        <div className="grid gap-6 lg:grid-cols-2">
          {industries.map((industry, index) => {
            const Icon = getIcon(industry.icon);
            const detail = industryDetail[industry.id] ?? {
              challenges: ['Threat exposure', 'Compliance pressure', 'Operational complexity'],
              solutions: ['MDR', 'Risk Assessment', 'Incident Response'],
            };

            return (
              <motion.article
                key={industry.id}
                id={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="rounded-lg border border-brand-border bg-white p-6 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-brand-primary/50"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-primary/15 text-brand-primary ring-1 ring-brand-primary/30">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-950">{industry.title}</h2>
                    <p className="mt-3 leading-7 text-slate-600">{industry.description}</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-brand-border bg-[#f6f1f7] p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Key challenges</p>
                    <ul className="mt-3 space-y-2">
                      {detail.challenges.map((challenge) => (
                        <li key={challenge} className="flex gap-2 text-sm text-slate-700">
                          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-link" />
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-brand-border bg-[#f6f1f7] p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-link">Solutions provided</p>
                    <ul className="mt-3 space-y-2">
                      {detail.solutions.map((solution) => (
                        <li key={solution} className="flex gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Link href="/contact?type=industry" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-primary hover:text-slate-950">
                  Discuss your industry
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f6f1f7]">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [98, '%', 'Threat Visibility'],
            [24, '/7', 'Monitoring'],
            [500, '+', 'Security Assessments'],
          ].map(([value, suffix, label]) => (
            <EnterpriseCard key={label as string} className="p-8 text-center">
              <p className="font-display text-5xl font-bold text-slate-950">
                <CounterMetric value={value as number} suffix={suffix as string} />
              </p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-600">{label}</p>
            </EnterpriseCard>
          ))}
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f8f7fa]">
        <SectionIntro eyebrow="Why Industries Choose Us" title="Enterprise-grade delivery for complex operating environments" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {chooseUs.map(([title, description, Icon]) => (
            <EnterpriseCard key={title as string} className="p-6">
              <Icon className="mb-4 h-6 w-6 text-brand-primary" />
              <h3 className="font-bold text-slate-950">{title as string}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description as string}</p>
            </EnterpriseCard>
          ))}
        </div>
        <div className="mt-12 text-center">
          <PrimaryLink href="/contact?type=industry">Book Industry Security Review</PrimaryLink>
        </div>
      </EnterpriseSection>
      <EnterpriseFooter />
    </EnterprisePage>
  );
}

'use client';

import EnterpriseFooter from '@/components/enterprise/layout/EnterpriseFooter';
import {
  EnterpriseCard,
  EnterprisePage,
  EnterpriseSection,
  PrimaryLink,
  SecondaryLink,
  SectionIntro,
  SharpGrid,
} from '@/components/enterprise/ui/EnterprisePrimitives';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { Activity, CheckCircle2, Cloud, Eye, FileCheck, Lock, Radar, ShieldCheck, Timer, Wallet, Workflow, Zap } from 'lucide-react';
import Link from 'next/link';

const solutions = [
  {
    icon: Radar,
    title: 'Managed Detection & Response',
    description: '24/7 monitoring and response across endpoint, identity, email, cloud, and network telemetry.',
    capabilities: ['Threat detection', 'Incident triage', 'Threat hunting', 'SOC monitoring', 'Response automation'],
    outcome: 'Reduce detection and response times by up to 80%.',
    href: '/services/mdr',
  },
  {
    icon: Cloud,
    title: 'Cloud Security Posture',
    description: 'Continuous posture management for AWS, Azure, GCP, SaaS, containers, and cloud workloads.',
    capabilities: ['CSPM', 'Misconfiguration detection', 'Cloud workload defense', 'Identity risk review', 'Remediation guidance'],
    outcome: 'Lower cloud exposure while improving engineering velocity.',
    href: '/services/cloud-security',
  },
  {
    icon: Lock,
    title: 'Zero Trust Architecture',
    description: 'Identity-first security architecture with least privilege, segmentation, and continuous verification.',
    capabilities: ['Access control design', 'Identity hardening', 'Network segmentation', 'Policy mapping', 'Control validation'],
    outcome: 'Reduce lateral movement risk and strengthen access governance.',
    href: '/services/compliance-risk',
  },
  {
    icon: Workflow,
    title: 'Security Automation & SOAR',
    description: 'Orchestrated workflows that reduce analyst workload and standardize response execution.',
    capabilities: ['SOAR playbooks', 'Alert enrichment', 'Case routing', 'Automated containment', 'Executive reporting'],
    outcome: 'Reduce repetitive SOC effort and improve response consistency.',
    href: '/services/security-automation',
  },
];

const benefits = [
  ['Faster Detection', 'Correlate signals across security tools and reduce time spent on low-value alert review.', Timer],
  ['Reduced Risk', 'Prioritize the exposures, identities, assets, and workflows most likely to affect the business.', ShieldCheck],
  ['Compliance Readiness', 'Map controls and reporting to SOC 2, ISO 27001, PCI DSS, NIST CSF, and internal governance.', FileCheck],
  ['Lower Operational Cost', 'Use managed expertise and automation instead of scaling every capability internally.', Wallet],
  ['Improved Visibility', 'Unify endpoint, identity, cloud, SaaS, and network telemetry into clearer operational views.', Eye],
  ['Faster Response', 'Move from alert to containment with defined playbooks, escalation, and response ownership.', Zap],
];

export default function SolutionsPage() {
  return (
    <EnterprisePage>
      <Navbar />
      <section className="relative overflow-hidden border-b border-brand-border bg-[#f6f1f7] pt-28">
        <SharpGrid />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Solutions</p>
            <h1 className="font-display text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Integrated cybersecurity solutions for enterprise defense
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              Modular capabilities that operate as one security program: detect faster, respond with discipline, reduce risk, and maintain compliance visibility.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href="/contact?type=assessment">Book Assessment</PrimaryLink>
              <SecondaryLink href="/services">Explore Services</SecondaryLink>
            </div>
          </div>
        </div>
      </section>

      <EnterpriseSection className="bg-[#f8f7fa]">
        <SectionIntro eyebrow="Platform Solutions" title="Deploy individually or as a unified security operations stack" />
        <div className="grid gap-6 lg:grid-cols-2">
          {solutions.map((solution, index) => (
            <EnterpriseCard key={solution.title} className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-primary/15 text-brand-primary ring-1 ring-brand-primary/30">
                  <solution.icon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-950">{solution.title}</h2>
                  <p className="mt-3 leading-7 text-slate-600">{solution.description}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Key capabilities</p>
                  <ul className="mt-3 space-y-2">
                    {solution.capabilities.map((capability) => (
                      <li key={capability} className="flex gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-link" />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-brand-border bg-[#f6f1f7] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-link">Business outcome</p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{solution.outcome}</p>
                  <Link href={solution.href} className="mt-4 inline-flex text-sm font-bold text-brand-primary hover:text-slate-950">
                    View solution
                  </Link>
                </div>
              </div>
            </EnterpriseCard>
          ))}
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f6f1f7]">
        <SectionIntro
          eyebrow="Security Operations Platform"
          title="How the solutions work together"
          description="Upsilon connects telemetry, detection logic, analyst workflows, compliance reporting, and response orchestration into one operating model."
        />
        <div className="grid gap-4 lg:grid-cols-5">
          {[
            ['Telemetry', 'Endpoint, identity, email, cloud, SaaS, and network signals.'],
            ['Detection', 'Rules, analytics, threat intel, and risk-based alerting.'],
            ['Triage', 'Analyst validation, enrichment, severity, and ownership.'],
            ['Response', 'Containment, remediation, executive updates, and evidence.'],
            ['Reporting', 'Metrics, compliance evidence, trends, and board visibility.'],
          ].map(([title, description], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="relative rounded-lg border border-brand-border bg-white p-5"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-link text-sm font-bold text-slate-950">{index + 1}</div>
              <h3 className="font-bold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
            </motion.div>
          ))}
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f8f7fa]">
        <SectionIntro eyebrow="Enterprise Benefits" title="Security outcomes leaders can measure" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([title, description, Icon]) => (
            <EnterpriseCard key={title as string} className="p-6">
              <Icon className="mb-4 h-6 w-6 text-brand-primary" />
              <h3 className="font-bold text-slate-950">{title as string}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description as string}</p>
            </EnterpriseCard>
          ))}
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f6f1f7]">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionIntro
            align="left"
            eyebrow="Trust"
            title="Built around frameworks enterprise buyers recognize"
            description="Our delivery maps to recognized cybersecurity and compliance expectations so technical progress can be translated into governance confidence."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['Industry Certifications', 'SOC 2, ISO 27001, CISSP, GIAC-aligned expertise.'],
              ['Framework Alignment', 'NIST CSF, CIS Controls, MITRE ATT&CK, Zero Trust.'],
              ['Compliance Coverage', 'PCI DSS, HIPAA, audit readiness, evidence workflows.'],
            ].map(([title, description]) => (
              <EnterpriseCard key={title} className="p-5">
                <Activity className="mb-4 h-6 w-6 text-brand-link" />
                <h3 className="font-bold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </EnterpriseCard>
            ))}
          </div>
        </div>
      </EnterpriseSection>
      <EnterpriseFooter />
    </EnterprisePage>
  );
}

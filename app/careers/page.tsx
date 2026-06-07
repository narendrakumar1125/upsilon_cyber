'use client';

import PageHero from '@/components/enterprise/layout/PageHero';
import PageShell from '@/components/enterprise/layout/PageShell';
import Section, { GlassCard } from '@/components/enterprise/ui/Section';
import ScrollReveal from '@/components/enterprise/ui/ScrollReveal';
import Link from 'next/link';

const roles = [
  { title: 'Senior SOC Analyst', location: 'Remote / US', team: 'Operations' },
  { title: 'Detection Engineer', location: 'Hyderabad - 500089', team: 'Engineering' },
  { title: 'Incident Response Consultant', location: 'Remote', team: 'Professional Services' },
  { title: 'Cloud Security Architect', location: 'Hybrid', team: 'Advisory' },
];

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers"
        title="Join the team defending the modern enterprise"
        description="Work with world-class analysts, engineers, and consultants on missions that matter."
      />
      <Section withGrid>
        <div className="space-y-4">
          {roles.map((r, i) => (
            <ScrollReveal key={r.title} delay={i * 0.06}>
              <GlassCard className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">{r.title}</h2>
                  <p className="text-sm text-slate-500">{r.team} · {r.location}</p>
                </div>
                <Link href="/contact" className="rounded-lg border border-cyan-500/40 px-4 py-2 text-sm font-bold text-cyan-400">
                  Apply
                </Link>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}

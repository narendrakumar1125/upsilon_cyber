'use client';

import { services } from '@/data/enterprise-content';
import Section, { SectionHeader } from '@/components/enterprise/ui/Section';
import ServiceCard from '@/components/enterprise/ui/ServiceCard';
import PremiumButton from '@/components/enterprise/ui/PremiumButton';

export default function ServicesGrid() {
  return (
    <Section id="services" background="light" withGrid divider>
      <SectionHeader
        eyebrow="Services"
        title="Enterprise security services, end to end"
        description="From managed SOC and MDR to cloud security, compliance, and automation—one partner for your entire security operations lifecycle."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <ServiceCard key={service.id} {...service} index={i} />
        ))}
      </div>
      <div className="mt-14 text-center">
        <PremiumButton href="/services" variant="outline">
          View All Services
        </PremiumButton>
      </div>
    </Section>
  );
}

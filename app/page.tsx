'use client';

import CTABanner from '@/components/enterprise/sections/CTABanner';
import EnterpriseHero from '@/components/enterprise/sections/EnterpriseHero';
import FAQSection from '@/components/enterprise/sections/FAQSection';
import IndustriesGrid from '@/components/enterprise/sections/IndustriesGrid';
import ResourcesSection from '@/components/enterprise/sections/ResourcesSection';
import ServicesGrid from '@/components/enterprise/sections/ServicesGrid';
import SOCSection from '@/components/enterprise/sections/SOCSection';
import StatsSection from '@/components/enterprise/sections/StatsSection';
import TestimonialsCarousel from '@/components/enterprise/sections/TestimonialsCarousel';
import ThreatIntelligence from '@/components/enterprise/sections/ThreatIntelligence';
import TrustedBy from '@/components/enterprise/sections/TrustedBy';
import TrustCertifications from '@/components/enterprise/ui/TrustCertifications';
import WhyChooseUs from '@/components/enterprise/sections/WhyChooseUs';
import EnterpriseFooter from '@/components/enterprise/layout/EnterpriseFooter';
import Navbar from '@/components/Navbar';
import { Suspense } from 'react';

function HomeContent() {
  return (
    <>
      <EnterpriseHero />
      <TrustCertifications variant="marquee" />
      <TrustedBy />
      <ServicesGrid />
      <SOCSection />
      <WhyChooseUs />
      <IndustriesGrid />
      <ThreatIntelligence />
      <StatsSection />
      <TestimonialsCarousel />
      <ResourcesSection />
      <FAQSection />
      <CTABanner />
    </>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-body">
      <Navbar />
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-slate-400">Loading…</div>}>
        <HomeContent />
      </Suspense>
      <EnterpriseFooter />
    </div>
  );
}

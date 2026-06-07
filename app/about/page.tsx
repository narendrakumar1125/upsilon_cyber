'use client';

import AboutPageContent from '@/components/enterprise/about/AboutPageContent';
import EnterpriseFooter from '@/components/enterprise/layout/EnterpriseFooter';
import Navbar from '@/components/Navbar';
import { Suspense } from 'react';

function AboutPageContentWrapper() {
  return (
    <div className="min-h-screen bg-brand-body">
      <Navbar />
      <AboutPageContent />
      <EnterpriseFooter />
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-white text-slate-500">Loading…</div>
      }
    >
      <AboutPageContentWrapper />
    </Suspense>
  );
}

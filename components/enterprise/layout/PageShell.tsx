'use client';

import EnterpriseFooter from './EnterpriseFooter';
import Navbar from '@/components/Navbar';
import { ReactNode, Suspense } from 'react';

export default function PageShell({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-h-screen bg-[#030712] ${className}`}>
      <Navbar />
      <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center text-slate-500">Loading…</div>}>
        <main>{children}</main>
      </Suspense>
      <EnterpriseFooter />
    </div>
  );
}

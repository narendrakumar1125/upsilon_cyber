'use client';

import { useEffect, useMemo, useState, Suspense } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import EnterpriseFooter from '@/components/enterprise/layout/EnterpriseFooter';
import { Briefcase, CheckCircle, ChevronRight } from 'lucide-react';
import servicesJson from '@/data/services.json';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

type Feature = string | { text: string };

type Service = {
  id: string;
  title: string;
  description: string;
  category: string;
  features: Feature[];
  featured?: boolean;
  price?: string;
  tags?: string[];
};

const fallbackServicesData: Service[] = servicesJson.map((service) => ({
  ...service,
  features: service.features,
}));

const categories = [
  { id: 'all', name: 'All Services' },
  { id: 'operations', name: 'Security Operations' },
  { id: 'cloud', name: 'Cloud Security' },
  { id: 'assessment', name: 'Assessment & Testing' },
  { id: 'response', name: 'Incident Response' },
  { id: 'advisory', name: 'Advisory & Compliance' },
  { id: 'automation', name: 'Automation' },
];

function normalizeFeatures(features: unknown): Feature[] {
  if (!Array.isArray(features)) return [];

  return features
    .map((feature) => {
      if (typeof feature === 'string') return feature;
      if (
        feature &&
        typeof feature === 'object' &&
        'text' in feature &&
        typeof (feature as { text?: unknown }).text === 'string'
      ) {
        return { text: (feature as { text: string }).text };
      }
      return null;
    })
    .filter((feature): feature is Feature => feature !== null);
}

function getFeatureText(feature: Feature) {
  return typeof feature === 'string' ? feature : feature.text;
}

function ServicesList() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [services, setServices] = useState<Service[]>(fallbackServicesData);

  useEffect(() => {
    let mounted = true;

    const fetchServices = async () => {
      try {
        const servicesQuery = query(collection(db, 'services'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(servicesQuery);
        const firestoreServices = snapshot.docs.map((doc) => {
          const data = doc.data() as Partial<Service>;
          return {
            ...data,
            id: doc.id,
            title: data.title ?? 'Security Service',
            description: data.description ?? '',
            category: data.category ?? 'operations',
            features: normalizeFeatures(data.features),
          };
        });

        const combinedServices = [...firestoreServices, ...fallbackServicesData];
        const uniqueServices = Array.from(new Map(combinedServices.map((service) => [service.id, service])).values());

        if (mounted) {
          setServices(uniqueServices);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        if (mounted) {
          setServices(fallbackServicesData);
        }
      }
    };

    fetchServices();

    return () => {
      mounted = false;
    };
  }, []);

  const filteredServices = useMemo(
    () => (activeCategory === 'all' ? services : services.filter((service) => service.category === activeCategory)),
    [activeCategory, services]
  );

  const onCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    window.requestAnimationFrame(() => {
      document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <main className="min-h-screen bg-[#f6f1f7] text-slate-950">
      <section className="relative overflow-hidden border-b border-violet-200/60 bg-gradient-to-b from-[#1a0820] via-[#281232] to-[#f6f1f7] pb-16 pt-32 sm:pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(255,255,255,0.18),transparent_28rem),radial-gradient(circle_at_82%_18%,rgba(30,128,249,0.16),transparent_24rem)]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-cyan-100">Services</p>
          <h1 className="mx-auto max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Enterprise security services built for clear outcomes
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-violet-50/80">
            Managed SOC, MDR, cloud security, incident response, and compliance programs with readable reporting,
            fast escalation, and practical remediation guidance.
          </p>
        </div>
      </section>

      <section className="sticky top-16 z-30 border-b border-violet-200/70 bg-[#f8f7fa]/95 py-4 shadow-sm shadow-violet-950/5 backdrop-blur-md lg:top-[4.25rem]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible">
            {categories.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'border-[#520a5a] bg-[#520a5a] text-white shadow-md shadow-violet-950/15'
                      : 'border-violet-200 bg-white text-slate-700 hover:border-[#520a5a]/50 hover:text-[#520a5a]'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services-grid" className="scroll-mt-36 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <article
                  key={service.id}
                  className="flex h-full flex-col rounded-xl border border-violet-200/80 bg-white p-6 shadow-lg shadow-violet-950/10 transition duration-300 hover:-translate-y-1 hover:border-[#520a5a]/50 hover:shadow-xl hover:shadow-violet-950/10"
                >
                  <div className="mb-5 flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f0e5f3] text-[#520a5a]">
                      <Briefcase className="h-6 w-6" aria-hidden />
                    </div>
                    <h2 className="font-display text-xl font-bold leading-snug text-slate-950">{service.title}</h2>
                  </div>

                  <p className="text-sm leading-7 text-slate-600">{service.description}</p>

                  {service.features.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-sm font-bold text-slate-900">Key features</h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.features.slice(0, 5).map((feature, index) => (
                          <li key={`${service.id}-${index}`} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#520a5a]" aria-hidden />
                            <span>{getFeatureText(feature)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Link
                    href={`/services/${service.id}`}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-[#520a5a]/20 bg-[#520a5a] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#6b2d75]"
                  >
                    Learn More
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </Link>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="border-y border-violet-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#520a5a]">Delivery model</p>
            <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-4xl">Our service process</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              A practical delivery path that keeps stakeholders aligned from discovery through continuous improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {[
              ['Assessment', 'Understand business risk, current controls, telemetry gaps, and the outcomes your team needs.'],
              ['Planning', 'Define scope, timelines, owners, success metrics, integration requirements, and escalation paths.'],
              ['Implementation', 'Deploy controls and workflows with minimal disruption while validating coverage and alert quality.'],
              ['Continuous Support', 'Tune detections, review metrics, improve response playbooks, and report progress clearly.'],
            ].map(([title, description], index) => (
              <div key={title} className="relative rounded-xl border border-violet-200 bg-[#fbf9fc] p-6 shadow-sm">
                <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-[#520a5a] text-sm font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="pr-10 text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#1a0820] via-[#281232] to-[#520a5a] py-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">Ready to enhance your security posture?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-violet-50/80">
            Talk with our security team about the services, coverage model, and response workflow that fit your environment.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#1a0820] transition hover:bg-violet-50"
            >
              Contact Our Team
            </Link>
            <Link
              href="/contact?type=demo"
              className="inline-flex items-center justify-center rounded-lg border border-violet-100/50 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Request a Demo
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#f6f1f7] text-slate-600">Loading services...</div>}>
      <div className="min-h-screen bg-[#f6f1f7]">
        <Navbar />
        <ServicesList />
        <EnterpriseFooter />
      </div>
    </Suspense>
  );
}

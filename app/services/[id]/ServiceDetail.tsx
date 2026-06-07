'use client';

import EnterpriseFooter from '@/components/enterprise/layout/EnterpriseFooter';
import {
  CounterMetric,
  EnterpriseCard,
  EnterprisePage,
  EnterpriseSection,
  PrimaryLink,
  SecondaryLink,
  SectionIntro,
  SharpGrid,
} from '@/components/enterprise/ui/EnterprisePrimitives';
import Navbar from '@/components/Navbar';
import servicesJson from '@/data/services.json';
import { db } from '@/lib/firebase';
import { collection, doc, getDoc } from 'firebase/firestore';
import { motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ClipboardCheck,
  FileSearch,
  Gauge,
  LockKeyhole,
  Network,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

type Feature = string | { title?: string; text?: string; description?: string };

type Service = {
  id: string;
  title: string;
  description: string;
  category?: string;
  overview?: string;
  benefits?: string[];
  features?: Feature[];
  process?: { step: string; description: string }[];
};

const fallbackServices = servicesJson as Service[];

const deliveryFramework = [
  ['Assessment', 'Baseline current controls, risk exposure, operating model, and stakeholder priorities.'],
  ['Planning', 'Define scope, milestones, responsibilities, telemetry needs, and measurable success criteria.'],
  ['Execution', 'Implement controls, workflows, reporting, and integrations with minimal business disruption.'],
  ['Validation', 'Test coverage, confirm operating readiness, and verify remediation against agreed outcomes.'],
  ['Continuous Improvement', 'Tune detection, reporting, process maturity, and compliance evidence over time.'],
];

const whyChoose = [
  ['Certified Security Experts', 'Practitioners with enterprise security operations, cloud, compliance, and response experience.', ShieldCheck],
  ['Proven Methodologies', 'Structured delivery models that reduce ambiguity across assessment, execution, and validation.', ClipboardCheck],
  ['Enterprise Experience', 'Programs designed for complex environments, multiple stakeholders, and measurable governance.', Network],
  ['Compliance Alignment', 'Mapped guidance for SOC 2, ISO 27001, NIST CSF, PCI DSS, HIPAA, and internal policy needs.', FileSearch],
  ['Risk Reduction Focus', 'Prioritized workstreams tied to business risk, operational impact, and attack surface reduction.', Target],
  ['Transparent Reporting', 'Executive-ready progress, decision points, risk status, and clear remediation ownership.', BarChart3],
];

function normalizeFeatures(features?: Feature[]) {
  if (!Array.isArray(features)) return [];

  return features
    .map((feature) => {
      if (typeof feature === 'string') return { title: feature, description: 'Enterprise-ready capability aligned to measurable security outcomes.' };
      return {
        title: feature.title ?? feature.text ?? 'Security capability',
        description: feature.description ?? 'Designed to improve control maturity, visibility, and operational resilience.',
      };
    })
    .slice(0, 6);
}

function normalizeBenefits(service: Service) {
  const benefits = service.benefits?.length ? service.benefits : service.features?.map((f) => (typeof f === 'string' ? f : f.title ?? f.text ?? 'Improved security maturity'));
  return (benefits?.length ? benefits : [
    'Improve security visibility across business-critical systems',
    'Reduce operational risk with structured delivery and reporting',
    'Strengthen governance, compliance, and response readiness',
  ]).slice(0, 6);
}

export default function ServiceDetail() {
  const params = useParams();
  const serviceId = params.id as string;
  const [service, setService] = useState<Service | null>(() => fallbackServices.find((item) => item.id === serviceId) ?? null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadService = async () => {
      try {
        const serviceDoc = await getDoc(doc(collection(db, 'services'), serviceId));
        if (serviceDoc.exists()) {
          const data = serviceDoc.data() as Partial<Service>;
          if (mounted) {
            setService({
              id: serviceDoc.id,
              title: data.title ?? 'Security Service',
              description: data.description ?? '',
              category: data.category,
              overview: data.overview,
              benefits: data.benefits,
              features: data.features,
              process: data.process,
            });
          }
        }
      } catch (error) {
        console.error('Error fetching service:', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadService();

    return () => {
      mounted = false;
    };
  }, [serviceId]);

  const benefits = useMemo(() => (service ? normalizeBenefits(service) : []), [service]);
  const features = useMemo(() => (service ? normalizeFeatures(service.features) : []), [service]);

  if (loading && !service) {
    return (
      <EnterprisePage className="flex items-center justify-center">
        <p className="text-slate-600">Loading service...</p>
      </EnterprisePage>
    );
  }

  if (!service) {
    return (
      <EnterprisePage className="flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Service not found</h1>
          <Link href="/services" className="mt-4 inline-flex text-brand-primary hover:text-slate-950">
            Back to Services
          </Link>
        </div>
      </EnterprisePage>
    );
  }

  return (
    <EnterprisePage>
      <Navbar />
      <section className="relative overflow-hidden border-b border-brand-border bg-[#f6f1f7] pt-28">
        <SharpGrid />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1fr_27rem] lg:px-8">
          <div>
            <Link href="/services" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950">
              <ChevronLeft className="h-4 w-4" />
              Back to Services
            </Link>
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-brand-primary/40 bg-white text-brand-primary">
                <LockKeyhole className="h-7 w-7" />
              </div>
              <span className="rounded-full border border-brand-primary/40 bg-brand-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#C4B5FD]">
                {service.category ?? 'Enterprise Service'}
              </span>
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">
              {(service.overview || service.description).slice(0, 260)}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href="/contact?type=assessment">Book Assessment</PrimaryLink>
              <SecondaryLink href="/contact?type=expert">Talk to Expert</SecondaryLink>
            </div>
          </div>

          <EnterpriseCard className="self-end p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Program metrics</p>
            <div className="mt-6 space-y-4">
              {[
                [95, '%', 'Project Success Rate'],
                [40, '%', 'Faster Security Deployment'],
                [24, '/7', 'Program Oversight'],
              ].map(([value, suffix, label]) => (
                <div key={label as string} className="rounded-lg border border-brand-border bg-[#f8f7fa] p-5">
                  <p className="font-display text-4xl font-bold text-slate-950">
                    <CounterMetric value={value as number} suffix={suffix as string} />
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{label}</p>
                </div>
              ))}
            </div>
          </EnterpriseCard>
        </div>
      </section>

      <EnterpriseSection className="bg-[#f8f7fa]">
        <SectionIntro eyebrow="Key Benefits" title="Security outcomes delivered with operational discipline" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <EnterpriseCard key={benefit} className="p-6">
              <CheckCircle2 className="mb-4 h-6 w-6 text-[#7C3AED]" />
              <h3 className="font-semibold text-slate-950">Benefit {index + 1}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{benefit}</p>
            </EnterpriseCard>
          ))}
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f6f1f7]">
        <SectionIntro eyebrow="Capabilities" title="What this service includes" description="A practical operating model designed for visibility, accountability, and measurable risk reduction." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <EnterpriseCard key={feature.title} className="p-6">
              <Gauge className="mb-4 h-6 w-6 text-brand-link" />
              <h3 className="text-lg font-bold text-slate-950">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
            </EnterpriseCard>
          ))}
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f8f7fa]">
        <SectionIntro eyebrow="Our Delivery Framework" title="From assessment to continuous improvement" />
        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-4 top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-[#7C3AED] to-[#2563EB] md:block" />
          <div className="space-y-5">
            {deliveryFramework.map(([step, description], index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="relative grid gap-4 md:grid-cols-[3rem_1fr]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-sm font-bold text-slate-950">
                  {index + 1}
                </div>
                <div className="rounded-lg border border-brand-border bg-white p-5">
                  <h3 className="font-bold text-slate-950">{step}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f6f1f7]">
        <SectionIntro eyebrow="Why Choose Upsilon" title="Built for enterprise cybersecurity programs" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map(([title, description, Icon]) => (
            <EnterpriseCard key={title as string} className="p-6">
              <Icon className="mb-4 h-6 w-6 text-brand-primary" />
              <h3 className="font-bold text-slate-950">{title as string}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description as string}</p>
            </EnterpriseCard>
          ))}
        </div>
      </EnterpriseSection>

      <EnterpriseSection className="bg-[#f8f7fa]">
        <div className="rounded-lg border border-violet-200/20 bg-gradient-to-r from-[#1a0820] via-[#24122d] to-[#520a5a] p-8 text-white shadow-2xl shadow-brand-primary/20 sm:p-10 lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Enterprise readiness</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white">Ready to Strengthen Your Security Program?</h2>
            <p className="mt-3 max-w-2xl text-violet-50/80">Engage Upsilon Cyber Defense to move from fragmented security work to a measurable, enterprise-ready program.</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
            <PrimaryLink href="/contact?type=assessment">Book Assessment</PrimaryLink>
            <SecondaryLink href="/contact?type=expert">Talk to Expert</SecondaryLink>
          </div>
        </div>
      </EnterpriseSection>
      <EnterpriseFooter />
    </EnterprisePage>
  );
}

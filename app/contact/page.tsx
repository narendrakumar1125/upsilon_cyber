'use client';

import EnterpriseFooter from '@/components/enterprise/layout/EnterpriseFooter';
import {
  EnterpriseCard,
  EnterprisePage,
  EnterpriseSection,
  SectionIntro,
  SharpGrid,
} from '@/components/enterprise/ui/EnterprisePrimitives';
import Navbar from '@/components/Navbar';
import { brand } from '@/data/enterprise-content';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ChevronDown, Mail, MapPin, MessageSquare, Phone, ShieldCheck, User } from 'lucide-react';
import { useState } from 'react';

const inquiryOptions = [
  { id: 'assessment', label: 'Security Assessment', icon: ShieldCheck },
  { id: 'demo', label: 'Book a Demo', icon: Calendar },
  { id: 'services', label: 'Managed Services', icon: MessageSquare },
  { id: 'general', label: 'General Inquiry', icon: User },
];

const faq = [
  ['How quickly will your team respond?', 'Business inquiries receive a response within 24 hours. Active support and managed service coverage is available 24/7.'],
  ['Can you support enterprise and regulated environments?', 'Yes. Our work aligns with SOC 2, ISO 27001, NIST CSF, PCI DSS, HIPAA, and internal governance expectations.'],
  ['Do you provide assessments before recommending services?', 'Yes. We start by understanding risk, architecture, business priorities, and operational maturity before proposing a delivery path.'],
  ['Can you work with existing security tools?', 'Yes. Upsilon integrates with existing SIEM, EDR, cloud, identity, ticketing, and reporting workflows where practical.'],
];

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
    inquiryType: 'assessment',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    if (!formData.email.includes('@')) {
      setSubmitError('Enter a valid work email address.');
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitSuccess(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', mobile: '', subject: '', message: '', inquiryType: 'assessment' });
  };

  return (
    <EnterpriseCard className="p-6 sm:p-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Contact sales</p>
        <h2 className="mt-3 text-2xl font-bold text-slate-950">Tell us about your security priorities</h2>
        <p className="mt-2 text-sm leading-7 text-slate-600">We will route your request to the right security specialist.</p>
      </div>

      {submitSuccess && (
        <div className="mb-6 rounded-lg border border-emerald-500/30 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
          Message sent successfully. Our team will respond within 24 hours.
        </div>
      )}
      {submitError && (
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-50 p-4 text-sm font-semibold text-red-800">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <fieldset>
          <legend className="mb-3 text-sm font-bold text-slate-700">Inquiry type</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {inquiryOptions.map(({ id, label, icon: Icon }) => {
              const active = formData.inquiryType === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, inquiryType: id }))}
                  className={`rounded-lg border p-4 text-left transition ${
                    active ? 'border-brand-primary bg-brand-primary/15 text-slate-950' : 'border-brand-border bg-[#f6f1f7] text-slate-600 hover:border-[#2563EB]/70'
                  }`}
                >
                  <Icon className="mb-3 h-5 w-5 text-brand-primary" />
                  <span className="text-sm font-bold">{label}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Name" name="name" value={formData.name} onChange={handleChange} required />
          <Field label="Work Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
          <Field label="Mobile Number" name="mobile" type="tel" value={formData.mobile} onChange={handleChange} required />
          <Field label="Subject" name="subject" value={formData.subject} onChange={handleChange} required />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-bold text-slate-700">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            required
            className="w-full rounded-lg border border-brand-border bg-[#f6f1f7] px-4 py-3 text-slate-950 placeholder:text-[#64748B] outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30"
            placeholder="Describe your environment, timeline, and security goals."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-brand-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </EnterpriseCard>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-bold text-slate-700">
        {label}
        {required ? ' *' : ''}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-lg border border-brand-border bg-[#f6f1f7] px-4 py-3 text-slate-950 placeholder:text-[#64748B] outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30"
        placeholder={label}
      />
    </div>
  );
}

function ContactInfo() {
  const items = [
    ['Response Time', 'Within 24 Hours', CheckCircle2],
    ['Support Availability', '24/7', ShieldCheck],
    ['Phone', brand.phone, Phone],
    ['Email', brand.email, Mail],
    ['Headquarters', brand.address, MapPin],
  ];

  return (
    <div className="space-y-5">
      {items.map(([label, value, Icon]) => (
        <EnterpriseCard key={label as string} className="p-5">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-primary/15 text-brand-primary ring-1 ring-brand-primary/30">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-950">{label as string}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{value as string}</p>
            </div>
          </div>
        </EnterpriseCard>
      ))}
    </div>
  );
}

function ContactFAQ() {
  const [open, setOpen] = useState(0);

  return (
    <EnterpriseSection className="bg-[#f8f7fa]">
      <SectionIntro eyebrow="FAQ" title="Common questions before we start" />
      <div className="mx-auto max-w-4xl space-y-3">
        {faq.map(([question, answer], index) => (
          <div key={question} className="overflow-hidden rounded-lg border border-brand-border bg-white">
            <button
              type="button"
              onClick={() => setOpen(open === index ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-slate-950"
              aria-expanded={open === index}
            >
              {question}
              <motion.span animate={{ rotate: open === index ? 180 : 0 }}>
                <ChevronDown className="h-5 w-5 text-brand-primary" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="border-t border-brand-border px-5 pb-5 pt-3 text-sm leading-7 text-slate-600">{answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </EnterpriseSection>
  );
}

export default function ContactPage() {
  return (
    <EnterprisePage>
      <Navbar />
      <section className="relative overflow-hidden border-b border-brand-border bg-[#f6f1f7] pt-28">
        <SharpGrid />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Contact</p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Talk to Upsilon Cyber Defense
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Get expert guidance on managed SOC, MDR, cloud security, incident response, compliance, and security program maturity.
          </p>
        </div>
      </section>

      <EnterpriseSection className="bg-[#f8f7fa]">
        <div className="grid gap-8 lg:grid-cols-[24rem_1fr]">
          <ContactInfo />
          <ContactForm />
        </div>
      </EnterpriseSection>

      <ContactFAQ />
      <EnterpriseFooter />
    </EnterprisePage>
  );
}

import { Metadata } from 'next';

const baseMetadata: Metadata = {
  title: {
    default: 'Upsilon Cyber Defense — Enterprise Cybersecurity & Managed SOC',
    template: '%s | Upsilon Cyber Defense',
  },
  description:
    'Defending modern enterprises against advanced threats. 24/7 managed SOC, MDR, cloud security, incident response, and compliance for global organizations.',
  keywords: [
    'enterprise cybersecurity',
    'managed SOC',
    'MDR',
    'SIEM',
    'cloud security',
    'incident response',
    'MSSP',
    'threat hunting',
  ],
  authors: [{ name: 'Upsilon Cyber Defense' }],
  creator: 'Upsilon Cyber Defense',
  publisher: 'Upsilon Cyber Defense',
  metadataBase: new URL('https://upsilonsecurity.com'),
  openGraph: {
    title: 'Upsilon Cyber Defense — Enterprise Cybersecurity',
    description: '24/7 Managed Security Operations for the modern enterprise.',
    siteName: 'Upsilon Cyber Defense',
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
};

export default baseMetadata;

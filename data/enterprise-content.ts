export const brand = {
  name: 'Upsilon Cyber Defense',
  tagline: 'Defending Modern Enterprises Against Advanced Threats',
  subtagline: '24/7 Managed Security Operations',
  email: 'support@upsilonsecurity.com',
  phone: '+91 7997888844',
  address: 'Hyderabad - 500089',
};

export const certifications = [
  { id: 'soc2', name: 'SOC 2 Type II', abbr: 'SOC 2' },
  { id: 'iso27001', name: 'ISO 27001', abbr: 'ISO' },
  { id: 'pci', name: 'PCI DSS', abbr: 'PCI' },
  { id: 'nist', name: 'NIST CSF', abbr: 'NIST' },
  { id: 'cissp', name: 'CISSP', abbr: 'CISSP' },
  { id: 'giac', name: 'GIAC', abbr: 'GIAC' },
] as const;

export const heroTypingLines = [
  'Cybersecurity built for the modern enterprise.',
  '24/7 managed security operations.',
  'Detect faster. Respond with confidence.',
];

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
  { href: '/resources', label: 'Resources' },
  { href: '/contact', label: 'Contact' },
];

export const hero = {
  eyebrow: 'Enterprise MSSP & Security Operations',
  title: 'Cybersecurity built for the modern enterprise.',
  description:
    'Upsilon Cyber Defense delivers managed SOC, MDR, cloud security, and incident response—helping global organizations detect threats faster, respond with confidence, and maintain continuous compliance.',
  ctaPrimary: 'Book a Security Assessment',
  ctaSecondary: 'Talk to an Expert',
  trustIndicators: ['24/7 SOC', 'Threat Detection', 'Compliance', 'Incident Response'],
};

export const trustedLogos = [
  'Nexus Financial', 'CloudScale', 'Vertex Manufacturing', 'Apex Retail',
  'GovSecure', 'DataForge', 'Quantum SaaS', 'Pacific Energy',
];

export const services = [
  { id: 'managed-soc', title: 'Managed SOC Services', description: '24/7 security operations with expert analysts, tuned detections, and executive-ready reporting.', icon: 'Shield' },
  { id: 'mdr', title: 'MDR', description: 'Managed Detection & Response across endpoints, identity, and cloud with rapid containment.', icon: 'Radar' },
  { id: 'siem-management', title: 'SIEM Management', description: 'Log ingestion, correlation, use-case tuning, and compliance reporting at scale.', icon: 'Activity' },
  { id: 'cloud-security', title: 'Cloud Security', description: 'CSPM, workload protection, and multi-cloud posture management for AWS, Azure, and GCP.', icon: 'Cloud' },
  { id: 'vulnerability-management', title: 'Vulnerability Management', description: 'Continuous scanning, risk-based prioritization, and remediation workflows.', icon: 'Scan' },
  { id: 'incident-response', title: 'Incident Response', description: 'Retainers, playbooks, tabletop exercises, and breach response when minutes matter.', icon: 'Siren' },
  { id: 'threat-hunting', title: 'Threat Hunting', description: 'Proactive hypothesis-driven hunts across your environment to find hidden adversaries.', icon: 'Crosshair' },
  { id: 'penetration-testing', title: 'Penetration Testing', description: 'External, internal, and application testing with actionable remediation guidance.', icon: 'Target' },
  { id: 'compliance-risk', title: 'Compliance & Risk Assessments', description: 'SOC 2, ISO 27001, NIST, and regulatory alignment with evidence-backed programs.', icon: 'FileCheck' },
  { id: 'security-automation', title: 'Security Automation', description: 'SOAR playbooks, orchestration, and workflow automation to scale your security team.', icon: 'Workflow' },
];

export const socMetrics = [
  { label: 'Threats Detected', value: '2.4M+', suffix: '/mo' },
  { label: 'Incidents Resolved', value: '18K+', suffix: '/yr' },
  { label: 'Mean Time to Respond', value: '<12', suffix: ' min' },
  { label: 'Global Monitoring', value: '24/7', suffix: '' },
];

export const whyChoose = [
  { title: 'Certified Security Experts', description: 'CISSP, GIAC, and cloud-certified analysts with deep enterprise experience.', icon: 'Award' },
  { title: 'AI-Powered Threat Detection', description: 'Machine learning enrichment layered with human validation to reduce alert fatigue.', icon: 'Brain' },
  { title: 'Enterprise-Grade Protection', description: 'Defense-in-depth across endpoint, identity, network, and cloud workloads.', icon: 'Lock' },
  { title: 'Fast Incident Response', description: 'Structured escalation, containment playbooks, and executive communication support.', icon: 'Zap' },
  { title: 'Compliance Support', description: 'Continuous control monitoring mapped to SOC 2, ISO, PCI, and industry frameworks.', icon: 'ClipboardCheck' },
  { title: 'Scalable Security Operations', description: 'Flexible MSSP models that grow with your business—from mid-market to global enterprise.', icon: 'TrendingUp' },
];

export const industries = [
  { id: 'financial', title: 'Financial Services', description: 'Fraud, AML, and regulatory-grade security for banks and fintech.', icon: 'Landmark' },
  { id: 'saas', title: 'SaaS & Technology', description: 'Secure product velocity with DevSecOps and customer trust programs.', icon: 'Cpu' },
  { id: 'manufacturing', title: 'Manufacturing', description: 'OT/IT convergence, supply chain risk, and operational resilience.', icon: 'Factory' },
  { id: 'retail', title: 'Retail & eCommerce', description: 'PCI, payment security, and peak-season threat readiness.', icon: 'ShoppingCart' },
  { id: 'government', title: 'Government', description: 'FedRAMP-aligned controls and secure citizen services.', icon: 'Building' },
  { id: 'education', title: 'Education', description: 'Campus-wide identity, research data, and ransomware defense.', icon: 'GraduationCap' },
  { id: 'healthcare', title: 'Healthcare', description: 'HIPAA-aligned programs without sacrificing clinical uptime.', icon: 'HeartPulse' },
  { id: 'startups', title: 'Startups', description: 'Right-sized security for fast growth and investor diligence.', icon: 'Rocket' },
];

export const threatAlerts = [
  { severity: 'critical', title: 'Credential stuffing campaign detected', region: 'North America', time: '2m ago' },
  { severity: 'high', title: 'Suspicious lateral movement — AWS', region: 'EU-West', time: '8m ago' },
  { severity: 'medium', title: 'New CVE exploitation attempt blocked', region: 'APAC', time: '14m ago' },
  { severity: 'low', title: 'Policy drift — privileged access', region: 'Global', time: '22m ago' },
];

export const stats = [
  { value: 500, suffix: '+', label: 'Enterprise clients protected' },
  { value: 99.9, suffix: '%', label: 'SOC platform uptime' },
  { value: 12, suffix: ' min', label: 'Average critical response time' },
  { value: 40, suffix: '+', label: 'Countries monitored' },
];

export const testimonials = [
  { quote: 'Upsilon transformed our security operations. We went from drowning in alerts to a mature, measurable program with board-level visibility.', author: 'Sarah Chen', role: 'CISO, Nexus Financial' },
  { quote: 'Their MDR team caught a sophisticated intrusion that our previous vendor missed. Response was fast, calm, and thoroughly documented.', author: 'Marcus Webb', role: 'VP Security, CloudScale' },
  { quote: 'We scaled from Series B to enterprise customers without compromising security posture—Upsilon was a force multiplier for our lean team.', author: 'Priya Nair', role: 'CTO, DataForge' },
];

export const resources = [
  {
    type: 'Blog',
    title: '2026 Enterprise Threat Landscape Report',
    excerpt: 'Key trends in ransomware, identity attacks, and cloud exploitation, with practical controls security leaders can prioritize this quarter.',
    href: '/blog',
  },
  {
    type: 'Advisory',
    title: 'Critical Patch: Remote Code Execution Chain',
    excerpt: 'Immediate actions for security teams, including exposure checks, patch prioritization, compensating controls, and post-remediation validation steps.',
    href: '/resources',
  },
  {
    type: 'Report',
    title: 'SOC Maturity Benchmark Study',
    excerpt: 'How top-performing security teams structure detection engineering, escalation workflows, analyst coverage, and executive reporting.',
    href: '/resources',
  },
  {
    type: 'Guide',
    title: 'SOC 2 Readiness Playbook',
    excerpt: 'Evidence collection, control mapping, policy ownership, audit preparation, and continuous monitoring guidance for teams moving toward Type II.',
    href: '/resources',
  },
];

export const caseStudies = [
  { title: 'Global SaaS Provider Cuts MTTR by 68%', industry: 'SaaS', result: 'Unified MDR and SIEM across multi-cloud estate' },
  { title: 'Financial Institution Achieves SOC 2 Type II', industry: 'Financial Services', result: 'Compliance program in 6 months with continuous monitoring' },
  { title: 'Manufacturer Secures OT and IT Convergence', industry: 'Manufacturing', result: 'Segmentation, monitoring, and incident playbooks for plants' },
];

export const faq = [
  { q: 'How quickly can Upsilon onboard our environment?', a: 'Typical enterprise onboarding completes in 2–4 weeks depending on log sources, endpoints, and integration complexity.' },
  { q: 'Do you support hybrid and multi-cloud environments?', a: 'Yes. We support AWS, Azure, GCP, on-premises, and hybrid architectures with unified visibility.' },
  { q: 'What compliance frameworks do you align with?', a: 'SOC 2, ISO 27001, NIST CSF, PCI DSS, HIPAA, and custom regulatory requirements.' },
];

/* Upsilon Cyber Defense — shared nav & footer (light enterprise theme) */
const BRAND = {
  name: 'Upsilon Cyber Defense',
  tagline: 'Defending Modern Enterprises Against Advanced Threats',
  email: 'support@upsilonsecurity.com',
  phone: '+91 7997888844',
  address: 'Hyderabad - 500089',
};

const CERTIFICATIONS = [
  { abbr: 'SOC 2', name: 'SOC 2 Type II' },
  { abbr: 'ISO', name: 'ISO 27001' },
  { abbr: 'PCI', name: 'PCI DSS' },
  { abbr: 'NIST', name: 'NIST CSF' },
  { abbr: 'CISSP', name: 'CISSP' },
  { abbr: 'GIAC', name: 'GIAC' },
];

const NAV = [
  { href: 'index.html', label: 'Home' },
  { href: 'services.html', label: 'Services' },
  { href: 'solutions.html', label: 'Solutions' },
  { href: 'industries.html', label: 'Industries' },
  { href: 'about.html', label: 'About' },
  { href: 'resources.html', label: 'Resources' },
  { href: 'contact.html', label: 'Contact' },
];

const SERVICES_LINKS = [
  ['Managed SOC', 'services.html#managed-soc'],
  ['MDR', 'services.html#mdr'],
  ['SIEM Management', 'services.html#siem'],
  ['Cloud Security', 'services.html#cloud'],
  ['Incident Response', 'services.html#ir'],
  ['Threat Hunting', 'services.html'],
  ['Penetration Testing', 'services.html'],
];

function renderCertGrid(title) {
  const heading = title
    ? `<p class="eyebrow" style="text-align:center;margin-bottom:1.5rem">${title}</p>`
    : '';
  return `${heading}<div class="cert-grid">${CERTIFICATIONS.map(
    (c) =>
      `<div class="cert-card reveal"><div class="cert-card-icon">🛡</div><abbr>${c.abbr}</abbr><small>${c.name}</small></div>`
  ).join('')}</div>`;
}

function renderCertMarquee() {
  const items = [...CERTIFICATIONS, ...CERTIFICATIONS]
    .map((c) => `<span class="cert-marquee-item">${c.name}</span>`)
    .join('');
  return `
  <div class="cert-marquee">
    <p class="cert-marquee-label">◆ Certified &amp; Trusted</p>
    <div style="overflow:hidden"><div class="cert-marquee-track" id="certMarqueeTrack">${items}</div></div>
  </div>`;
}

function renderCertCompact() {
  return `<div class="cert-compact">${CERTIFICATIONS.map(
    (c) => `<span>${c.name}</span>`
  ).join('')}</div>`;
}

function renderNav(activeFile) {
  const links = NAV.map(
    (n) =>
      `<a href="${n.href}" class="${n.href === activeFile ? 'active' : ''}">${n.label}</a>`
  ).join('');
  return `
  <header class="site-nav" id="siteNav">
    <div class="nav-inner">
      <a href="index.html" class="logo">
        <span class="logo-icon">◆</span> ${BRAND.name}
      </a>
      <nav class="nav-links" aria-label="Main">${links}
        <a href="contact.html" class="btn btn-primary" style="margin-left:0.35rem;padding:0.55rem 1rem">Book Assessment</a>
      </nav>
      <button type="button" class="menu-btn" id="menuBtn" aria-label="Menu">☰</button>
    </div>
  </header>
  <nav class="mobile-menu" id="mobileMenu" aria-label="Mobile">
    ${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}
    <a href="blog.html">Blog</a>
    <a href="careers.html">Careers</a>
    <a href="case-studies.html">Case Studies</a>
    <a href="contact.html" class="btn btn-primary" style="text-align:center;margin-top:0.5rem">Book Assessment</a>
  </nav>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `
  <footer class="site-footer">
    <div class="container" style="padding-bottom:0">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="logo" style="margin-bottom:1rem">
            <span class="logo-icon">◆</span> ${BRAND.name}
          </a>
          <p style="font-size:0.85rem;color:#64748b;line-height:1.7;max-width:18rem">${BRAND.tagline}</p>
          <p style="font-size:0.8rem;color:#94a3b8;margin-top:1rem">Enterprise MSSP — managed SOC, MDR, cloud security, and incident response.</p>
          <div class="footer-social">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="X">X</a>
            <a href="#" aria-label="YouTube">YT</a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            ${NAV.filter((n) => n.href !== 'index.html').map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
            <li><a href="careers.html">Careers</a></li>
            <li><a href="case-studies.html">Case Studies</a></li>
            <li><a href="blog.html">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            ${SERVICES_LINKS.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}
            <li><a href="services.html">View all →</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul style="font-size:0.85rem;color:#64748b;line-height:1.8">
            <li style="list-style:none">📍 ${BRAND.address}</li>
            <li style="list-style:none;margin-top:0.5rem"><a href="tel:+917997888844">${BRAND.phone}</a></li>
            <li style="list-style:none"><a href="mailto:${BRAND.email}">${BRAND.email}</a></li>
          </ul>
          <h4 style="margin-top:1.5rem">Newsletter</h4>
          <form class="footer-newsletter" onsubmit="event.preventDefault();alert('Subscribed! (Preview only)');">
            <input type="email" placeholder="Work email" required />
            <button type="submit" class="btn btn-primary" style="padding:0.65rem 1rem">Subscribe</button>
          </form>
        </div>
      </div>
      <p class="footer-certs-title">Certifications &amp; Compliance</p>
      <div class="footer-certs">
        ${CERTIFICATIONS.map((c) => `<span>${c.name}</span>`).join('')}
      </div>
      <div style="height:1px;background:linear-gradient(90deg,transparent,#bae6fd,transparent);margin-bottom:0"></div>
      <div class="footer-bottom container">
        <span>© ${year} ${BRAND.name}. All rights reserved.</span>
        <span>
          <a href="#">Privacy Policy</a> · <a href="#">Terms of Service</a>
        </span>
      </div>
    </div>
  </footer>`;
}

function injectLayout(activeFile) {
  const navEl = document.getElementById('nav-placeholder');
  const footEl = document.getElementById('footer-placeholder');
  if (navEl) navEl.outerHTML = renderNav(activeFile || 'index.html');
  if (footEl) footEl.outerHTML = renderFooter();
  initShell();
}

function initShell() {
  const loader = document.getElementById('page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 400);
    });
  }

  const progress = document.getElementById('scroll-progress');
  if (progress) {
    window.addEventListener(
      'scroll',
      () => {
        const h = document.documentElement;
        const pct = h.scrollTop / (h.scrollHeight - h.clientHeight);
        progress.style.width = pct * 100 + '%';
      },
      { passive: true }
    );
  }

  const nav = document.getElementById('siteNav');
  if (nav) {
    window.addEventListener(
      'scroll',
      () => {
        nav.classList.toggle('scrolled', window.scrollY > 20);
      },
      { passive: true }
    );
  }
}

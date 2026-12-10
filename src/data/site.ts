export const site = {
  name: 'Resilient Software Services LLP',
  shortName: 'Resilient Tech',
  tagline: 'Simple, yet powerful software experiences for Indian businesses.',
  url: 'https://www.resilient.tech',
  email: 'info@resilient.tech',
  address: {
    line1: '101, Deepam Signature, Jetalpur Road',
    line2: 'Alkapuri, Vadodara, Gujarat, India — 390020',
    maps: 'https://maps.app.goo.gl/pD4VbXmZoaTDbRFF9',
  },
  github: 'https://github.com/resilient-tech',
  linkedin: 'https://in.linkedin.com/company/resilient-tech',
  // Snapshot from GitHub API, Dec 2026. Update in src/data/products.ts when numbers change.
  stats: [
    { value: '294', label: 'GitHub stars', detail: 'India Compliance' },
    { value: '314', label: 'GitHub forks', detail: 'India Compliance' },
    { value: '9', label: 'Open-source products', detail: 'ERPNext / Frappe apps' },
    { value: '2018', label: 'Building since', detail: 'Vadodara, India' },
  ],
};

export const nav = [
  { label: 'Products', href: '/products/' },
  { label: 'India Compliance', href: '/products/india-compliance/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
];

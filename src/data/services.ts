export interface Service {
  slug: string;
  title: string;
  description: string;
  points: string[];
}

export const services: Service[] = [
  {
    slug: 'setup',
    title: 'ERPNext Setup',
    description:
      'Installing ERPNext can be daunting if you have no prior experience. We do it for you — server, site, SSL, email, backups and the essentials your team needs on day one.',
    points: ['Fresh ERPNext installation on cloud or your server', 'SSL, email, scheduled backups and monitoring basics', 'Company, users and masters configured for your business'],
  },
  {
    slug: 'customisation',
    title: 'Customisation',
    description:
      'A missing functionality, a custom report, or a personalised print format — we design and develop it for you, and where it makes sense, contribute it back to ERPNext so everyone benefits.',
    points: ['Custom features, reports and print formats', 'Workflows tailored to how your team actually works', 'Contributions upstream to ERPNext / Frappe where suitable'],
  },
  {
    slug: 'data-migration',
    title: 'Data Migration',
    description:
      'Moving to ERPNext from an existing system? We migrate your data to your ERPNext server, and offer bulk import / export when you need it.',
    points: ['Migration from Tally, Excel and legacy systems', 'Clean-up and validation of masters and opening balances', 'Bulk import / export tooling for repeat needs'],
  },
  {
    slug: 'integrations',
    title: 'Integrations',
    description:
      'We integrate ERPNext with the services you already use — banks, payment gateways, GST APIs, email and more — so you can manage operations from within ERPNext. This is the team behind India Compliance and our RazorpayX / bank integrations.',
    points: ['GST APIs: e-invoice, e-waybill, GSTR data, GSTIN checks', 'Bank and payout integrations (RazorpayX, bank APIs)', 'Third-party services via API or webhooks'],
  },
  {
    slug: 'training',
    title: 'Training',
    description:
      'On-site and remote training tailored to your company’s requirements — so your team gets things done in ERPNext with confidence and efficiency.',
    points: ['Role-based training for accounts, sales, purchase, inventory and HR', 'Training on your configured processes, not generic demos', 'Documentation and handholding after go-live'],
  },
  {
    slug: 'support',
    title: 'Support & Maintenance',
    description:
      'Something went wrong or you’re feeling stuck? Call or email us — we can also run a remote desktop session to resolve the issue, and handle software and system upgrades for you.',
    points: ['Remote troubleshooting over call, email or remote session', 'ERPNext and app upgrades, handled end-to-end', 'Ongoing maintenance so upgrades don’t become projects'],
  },
];

export const processSteps = [
  {
    title: '1. Discover',
    text: 'Tell us how your business runs today — systems, pain points and compliance needs. We’ll map what ERPNext (and India Compliance) can cover out of the box.',
  },
  {
    title: '2. Set up & configure',
    text: 'We install and configure ERPNext for you — company, taxes, users, workflows and the apps you need, including India Compliance for GST.',
  },
  {
    title: '3. Customise & integrate',
    text: 'Missing pieces get built and integrated: custom reports and formats, bank/payment integrations, data migration from your old system.',
  },
  {
    title: '4. Train & support',
    text: 'Your team is trained on your actual processes, and we stay on call for support, upgrades and maintenance after go-live.',
  },
];

export const faqs = [
  {
    q: 'What is India Compliance, and is it free?',
    a: 'India Compliance is our open-source (GPL-3.0) app for ERPNext that makes Indian GST compliance simple — GSTR-1 filing, purchase reconciliation against GSTR-2A/2B, e-invoicing, e-waybills and GSTIN verification. The app itself is free and open source; some automation features use paid GST APIs, accessible via an India Compliance account. See indiacompliance.app and docs.indiacompliance.app.',
  },
  {
    q: 'Do you only work with ERPNext?',
    a: 'ERPNext and the Frappe framework are our core stack — that is what our products (India Compliance, RazorpayX Integration, Payments Processor) are built on. If your project is a good fit for that stack, we can help end-to-end: setup, customisation, migration, integrations, training and support.',
  },
  {
    q: 'Can you host ERPNext for us, or set it up on our own server?',
    a: 'Both. We set up ERPNext on cloud hosting (including Frappe Cloud) or on your own server, with SSL, email and backups configured. Tell us where you’d like to run it when you get in touch.',
  },
  {
    q: 'I’m moving from Tally / Excel. Can you migrate our data?',
    a: 'Yes — data migration is one of our core services. We move masters, transactions and opening balances into ERPNext and validate them with you before go-live. Share what you’re moving from in the contact form.',
  },
  {
    q: 'Do you provide training and ongoing support?',
    a: 'Yes. We offer training tailored to your company’s roles and processes, and ongoing support and maintenance — including remote troubleshooting sessions and upgrades. Reach us at info@resilient.tech.',
  },
];

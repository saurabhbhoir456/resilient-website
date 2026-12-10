export interface Product {
  slug: string;
  name: string;
  short: string;
  description: string;
  features: string[];
  stars: number;
  forks: number;
  license: string;
  repo: string;
  site?: string;
  docs?: string;
  demo?: string;
  flagship?: boolean;
  category: string;
}

// Stars/forks: snapshot from the GitHub API, December 2026 (resilient-tech org).
// India Compliance releases: v16.12.0 (ERPNext v16) and v15.34.0 (ERPNext v15), both 7 Dec 2026.
export const products: Product[] = [
  {
    slug: 'india-compliance',
    name: 'India Compliance',
    short: 'GST compliance for ERPNext',
    description:
      'Simple, yet powerful compliance solutions for Indian businesses — integrated with GST APIs to simplify recurring compliance, from GSTR-1 to e-invoicing.',
    features: [
      'File GSTR-1 with automated preparation, intelligent data mapping and error validation',
      'Smart GST Invoice Management (IMS) for accurate GSTR-3B submissions',
      'Advanced purchase reconciliation against GSTR-2A / 2B to maximise ITC claims',
      'E-Invoice (IRN generation) and e-Waybill integration with the NIC / IRP portal',
      'Real-time GSTIN verification and document validation against government APIs',
      'Pre-built reports for GSTR-1, reconciliation and tax liability',
    ],
    stars: 294,
    forks: 314,
    license: 'GPL-3.0',
    repo: 'https://github.com/resilient-tech/india-compliance',
    site: 'https://indiacompliance.app',
    docs: 'https://docs.indiacompliance.app',
    demo: 'https://india-compliance.frappe.cloud/demo-login',
    flagship: true,
    category: 'Tax & Compliance',
  },
  {
    slug: 'razorpayx-integration',
    name: 'RazorpayX Integration',
    short: 'Bulk payouts from ERPNext',
    description:
      'Power your ERPNext payments with RazorpayX — automate payouts, reconcile transactions, and manage business finances without manual net-banking portal work.',
    features: [
      'Automated bulk payouts for vendors, with approval workflows before initiation',
      'Real-time payment status tracking and transaction reconciliation',
      'Multiple payment modes: IMPS / NEFT / RTGS / UPI, plus payments via link',
      'Daily sync of bank transactions into ERPNext',
      'Role-based access with 2FA to authorise manual payouts',
    ],
    stars: 26,
    forks: 7,
    license: 'GPL-3.0',
    repo: 'https://github.com/resilient-tech/razorpayx-integration',
    category: 'Payments & Banking',
  },
  {
    slug: 'bank-integration',
    name: 'Bank Integration',
    short: 'Bank transactions via API',
    description:
      'An unofficial API to handle bank transactions using ERPNext — authenticate with your bank, view balances and make payments from within ERPNext (v11+).',
    features: [
      'Bank authentication flow handled from ERPNext',
      'Make payments without leaving ERPNext',
      'Built for the banks and workflows common in India',
    ],
    stars: 24,
    forks: 22,
    license: 'MIT',
    repo: 'https://github.com/resilient-tech/bank_integration',
    category: 'Payments & Banking',
  },
  {
    slug: 'payments-processor',
    name: 'Payments Processor',
    short: 'Payment workflow automation',
    description:
      'Automate, optimise and customise payment workflows for ERPNext — from due-date calculation to bulk payments and reminders.',
    features: [
      'Smart due-date calculation considering terms, early-payment discounts and grace periods',
      'Bulk payment engine — generate payment entries for many invoices in one click',
      'Scheduled payments, automated reminders and customisable workflows',
    ],
    stars: 18,
    forks: 13,
    license: 'GPL-3.0',
    repo: 'https://github.com/resilient-tech/payments-processor',
    category: 'Payments & Banking',
  },
  {
    slug: 'payment-integration-utils',
    name: 'Payment Integration Utils',
    short: 'Base app for bank integrations',
    description:
      'Core utilities to build secure bank integrations in ERPNext — common roles, workflows, custom fields and helpers, so new integrations start from a safe base.',
    features: [
      'Predefined payment authorisation roles for secure handling',
      'Built-in two-factor authentication (2FA) support',
      'Reusable payment workflows and bulk-payment actions',
      'Flexible custom fields for integration-specific needs',
    ],
    stars: 17,
    forks: 11,
    license: 'GPL-3.0',
    repo: 'https://github.com/resilient-tech/payment_integration_utils',
    category: 'Payments & Banking',
  },
  {
    slug: 'sync-customizations',
    name: 'Sync Customizations',
    short: 'Version your customisations',
    description:
      'Automatically sync Custom Fields and Property Setters in Frappe sites — create customisations through the UI and get versionable files, no manual exports.',
    features: [
      'Auto-creation of customisation files when you edit via Customize Form / Form Builder',
      'Manual export with a single bench command (sc-export)',
      'Import synced automatically during database migration',
      'Sponsored by rtCamp and FilterSource',
    ],
    stars: 21,
    forks: 9,
    license: 'MIT',
    repo: 'https://github.com/resilient-tech/sync-customizations',
    category: 'Developer Tools',
  },
  {
    slug: 'transaction-parser',
    name: 'Transaction Parser',
    short: 'AI extraction from PDFs',
    description:
      'An AI-powered add-on for ERPNext that extracts structured data from PDFs and creates draft documents — Sales Orders and Purchase Invoices — with India-specific handling for GSTIN, PAN and HSN.',
    features: [
      'AI extraction with OpenAI, DeepSeek, Google Gemini or Anthropic Claude models',
      'Processes documents from PDFs and incoming emails',
      'Smart item matching against previous invoices, customisable schemas',
      'Regional support for Indian documents (GSTIN, PAN, HSN codes)',
    ],
    stars: 6,
    forks: 3,
    license: 'GPL-3.0',
    repo: 'https://github.com/resilient-tech/transaction-parser',
    category: 'AI & Documents',
  },
  {
    slug: 'mysqlclient-v15',
    name: 'MySQLClient for Frappe v15',
    short: 'Up to 4× faster database speeds',
    description:
      'MySQLClient support for Frappe v15 — set one config flag and enjoy up to 4× faster database speeds on qualifying setups.',
    features: [
      'Drop-in configuration: set use_mysqlclient to 1 and restart',
      'Built for Frappe v15 sites (sponsored by Aakvatech)',
    ],
    stars: 9,
    forks: 7,
    license: 'MIT',
    repo: 'https://github.com/resilient-tech/mysqlclient-v15',
    category: 'Developer Tools',
  },
  {
    slug: 'docsigner',
    name: 'DocSigner',
    short: 'Digital signatures for PDFs',
    description:
      'Open-source digital signatures for PDFs — sign with a USB token (DSC) or smartcard from any website, or with a key held on your own server. The PDF never leaves the server.',
    features: [
      'Browser carries only a 32-byte hash out and a ~256-byte signature back',
      'PIN prompt stays in the native app — it never touches the browser or network',
      'Signed output validates as PAdES; Python backend, plain JS elsewhere',
      'Server-held key signing supported for fully server-side flows',
    ],
    stars: 1,
    forks: 2,
    license: 'Apache-2.0',
    repo: 'https://github.com/resilient-tech/docsigner',
    category: 'AI & Documents',
  },
];

export const flagship = products.find((p) => p.flagship)!;
export const otherProducts = products.filter((p) => !p.flagship);

export const PLATFORM_STATS = [
  {
    label: 'Connected Apps',
    value: '06',
    detail: 'Storefront, Reseller, Vendor, Admin & API',
  },
  {
    label: 'Unified Core API',
    value: '01',
    detail: 'Node.js, Express, MongoDB & Socket.io',
  },
  {
    label: 'Client Runtimes',
    value: 'Flutter + React',
    detail: 'Cross-platform mobile & Vite web',
  },
  {
    label: 'Sync Latency',
    value: 'Real-Time',
    detail: 'Live inventory, orders & wallet payouts',
  },
];

export const ECOSYSTEM_APPS = [
  {
    id: 'curato-ecom',
    name: 'Customer Storefront',
    repo: 'curato-ecom',
    stack: 'Flutter',
    role: 'B2C Shopping Experience',
    description:
      'Fast, cross-platform storefront for browsing curated collections, managing carts, Cashfree checkout, and live order tracking.',
    highlights: [
      'Firebase Google Sign-In & OTP flows',
      'Live Delhivery shipment status updates',
      'Responsive web, iOS & Android builds',
    ],
  },
  {
    id: 'curato-reseller',
    name: 'Reseller Panel',
    repo: 'curato-reseller',
    stack: 'React · Vite · TypeScript',
    role: 'Social Commerce Engine',
    description:
      'Empowers creators and resellers to curate product catalogs, set custom profit markups, generate referral links, and withdraw earnings.',
    highlights: [
      'Custom per-product markup controls',
      'Instant referral link & collection builder',
      'Automated wallet ledger & withdrawal requests',
    ],
  },
  {
    id: 'user-reseller',
    name: 'Reseller Storefronts',
    repo: 'user-reseller',
    stack: 'React · Vite · TypeScript',
    role: 'Shareable Micro-Stores',
    description:
      'Lightweight, high-converting storefronts rendered dynamically for every reseller collection and shared referral link.',
    highlights: [
      'Zero-friction link-in-bio checkout',
      'Dynamic markup pricing & attribution',
      'SEO-ready sitemaps & social previews',
    ],
  },
  {
    id: 'curato-vendor',
    name: 'Vendor Portal',
    repo: 'curato-vendor',
    stack: 'Flutter',
    role: 'Supplier Operations',
    description:
      'Dedicated seller workspace for managing product inventory, fulfilling incoming orders, tracking payouts, and viewing sales analytics.',
    highlights: [
      'AI-generated product descriptions via OpenAI',
      'Order fulfillment & dispatch workflows',
      'Clear payout & settlement breakdowns',
    ],
  },
  {
    id: 'curato-admin',
    name: 'Admin Console',
    repo: 'curato-admin',
    stack: 'Flutter',
    role: 'Platform Governance',
    description:
      'Central command center to onboard vendors, oversee platform-wide orders, approve reseller payouts, and configure banners & settings.',
    highlights: [
      'Vendor & reseller approval workflows',
      'Payout verification & ledger oversight',
      'Dynamic storefront banner management',
    ],
  },
  {
    id: 'curato_backend',
    name: 'Unified Commerce API',
    repo: 'curato_backend',
    stack: 'Node.js · Express · MongoDB',
    role: 'Realtime Backbone',
    description:
      'Single source of truth powering every client app with REST endpoints, Socket.io realtime events, and automated background jobs.',
    highlights: [
      'Socket.io live order & wallet events',
      'PM2 + Nginx production deploy scripts',
      'Strict .env isolation & JWT security',
    ],
  },
];

export const INTEGRATIONS = [
  {
    name: 'MongoDB & Mongoose',
    category: 'Database',
    summary: 'Unified schemas for products, multi-party orders, wallets, and reseller attribution.',
  },
  {
    name: 'Socket.io',
    category: 'Realtime',
    summary: 'Instant bidirectional updates for order status changes, inventory, and live alerts.',
  },
  {
    name: 'Cashfree',
    category: 'Payments',
    summary: 'Seamless online checkout, webhook verification, and automated payment reconciliation.',
  },
  {
    name: 'Delhivery',
    category: 'Logistics',
    summary: 'End-to-end shipping label generation, AWB tracking, and delivery status sync.',
  },
  {
    name: 'Firebase Auth',
    category: 'Identity',
    summary: 'Secure Google sign-in and cross-app session management across web and mobile.',
  },
  {
    name: 'ImageKit',
    category: 'Media CDN',
    summary: 'On-the-fly image optimization, resizing, and fast global delivery for catalogs.',
  },
  {
    name: 'OpenAI',
    category: 'AI Copy',
    summary: 'Automated, conversion-ready product descriptions generated directly for vendors.',
  },
  {
    name: 'WhatsApp & SMTP',
    category: 'Messaging',
    summary: 'Transactional OTPs, order confirmations, and shipping alerts delivered everywhere.',
  },
];

export const PREVIEW_TABS = [
  {
    id: 'reseller',
    label: 'Reseller',
    app: 'curato-reseller',
    headline: 'Curate, mark up, and share in seconds',
    metrics: [
      { label: 'Active Collections', value: '14' },
      { label: 'Avg. Markup', value: '+22%' },
      { label: 'Wallet Balance', value: '₹18,450' },
    ],
    rows: [
      { title: 'Minimalist Ceramic Pour-Over', meta: 'Base ₹1,200 · Markup +₹350', status: 'Live Link' },
      { title: 'Linen Oversized Shirt — Sand', meta: 'Base ₹1,850 · Markup +₹450', status: 'Live Link' },
      { title: 'Brass Desk Organizer Set', meta: 'Base ₹950 · Markup +₹250', status: 'Synced' },
    ],
  },
  {
    id: 'customer',
    label: 'Customer',
    app: 'curato-ecom',
    headline: 'Frictionless checkout with live tracking',
    metrics: [
      { label: 'Order Status', value: 'In Transit' },
      { label: 'Courier', value: 'Delhivery' },
      { label: 'Payment', value: 'Cashfree' },
    ],
    rows: [
      { title: 'Order #CRT-4821 Confirmed', meta: 'Paid via Cashfree · ₹2,300', status: 'Verified' },
      { title: 'AWB Generated & Picked Up', meta: 'Delhivery Express · Mumbai Hub', status: 'Live' },
      { title: 'WhatsApp & Email Alert Sent', meta: 'Realtime Socket.io trigger', status: 'Delivered' },
    ],
  },
  {
    id: 'vendor',
    label: 'Vendor',
    app: 'curato-vendor',
    headline: 'Inventory, AI descriptions & fast payouts',
    metrics: [
      { label: 'Open Orders', value: '28' },
      { label: 'AI Copy Ready', value: '100%' },
      { label: 'Next Payout', value: '₹64,200' },
    ],
    rows: [
      { title: 'Handwoven Cotton Throw', meta: 'Description generated via OpenAI', status: 'Published' },
      { title: 'Batch #19 Dispatch Queue', meta: '12 parcels ready for Delhivery', status: 'Action' },
      { title: 'Weekly Settlement #W-44', meta: 'Cleared to bank account', status: 'Settled' },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    app: 'curato-admin',
    headline: 'Full visibility across vendors & payouts',
    metrics: [
      { label: 'Active Vendors', value: '42' },
      { label: 'Payout Queue', value: '06' },
      { label: 'API Health', value: '99.98%' },
    ],
    rows: [
      { title: 'Vendor Onboarding: Studio Kora', meta: 'KYC & catalog verified', status: 'Approved' },
      { title: 'Reseller Withdrawal #WD-109', meta: '₹4,500 · Auto-reconciled', status: 'Processed' },
      { title: 'Homepage Hero Banner', meta: 'Published to curato-ecom', status: 'Active' },
    ],
  },
];

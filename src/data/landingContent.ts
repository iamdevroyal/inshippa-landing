import type {
  AccountExperience,
  BentoCard,
  CapabilityHighlight,
  DealArenaLane,
  FooterColumn,
  MegaMenuLink,
  NavItem,
  TradeCountryOption,
  TradeCurrencyOption,
  TradeRoutePreset,
  TrustPillar,
  WorkflowStep,
} from '@/types/landing'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Platform', href: '#platform', hasMenu: true },
  { label: 'Solutions', href: '#experiences' },
  { label: 'Global Trade', href: '#global-trade' },
  { label: 'Resources', href: '#how-it-works' },
  { label: 'Company', href: '#trust' },
]

export const PLATFORM_MENU_LINKS: MegaMenuLink[] = [
  {
    title: 'Supplier Network',
    description: 'Discover public suppliers or invite existing trading partners privately.',
    href: '#platform',
    icon: 'network',
  },
  {
    title: 'Deal Arena',
    description: 'Run multi-supplier sourcing projects with private quotation lanes.',
    href: '#deal-arena',
    icon: 'layers',
  },
  {
    title: 'Inshippa Pay',
    description: 'Coordinate eligible cross-border trade payment workflows.',
    href: '#global-trade',
    icon: 'credit-card',
  },
  {
    title: 'Trade Records',
    description: 'Keep quotations, purchase orders, documents and updates together.',
    href: '#how-it-works',
    icon: 'file-text',
  },
  {
    title: 'Personal & Business',
    description: 'Built for both individual buyers and commercial teams.',
    href: '#experiences',
    icon: 'briefcase',
  },
  {
    title: 'Transparency & Control',
    description: 'Separate statuses for listing, verification and payment eligibility.',
    href: '#trust',
    icon: 'shield-check',
  },
]

export const HERO_CAPABILITY_CARDS: CapabilityHighlight[] = [
  {
    id: 'supplier-network',
    title: 'Supplier Network',
    description: 'Invite existing partners or discover public suppliers.',
    icon: 'globe',
  },
  {
    id: 'multi-supplier-sourcing',
    title: 'Deal Arena',
    description: 'Compare multi-supplier quotes in private lanes.',
    icon: 'git-branch',
  },
  {
    id: 'cross-border-payments',
    title: 'Supplier Payment',
    description: 'Coordinate eligible payouts matched to invoices.',
    icon: 'arrow-left-right',
  },
  {
    id: 'trade-visibility',
    title: 'Trade Records',
    description: 'Orders, documents and tracking in one place.',
    icon: 'file-check',
  },
]

export const PLATFORM_BENTO_CARDS: BentoCard[] = [
  {
    id: 'bento-supplier-network',
    eyebrow: 'Orbit Sourcing',
    title: 'Supplier Network',
    description:
      'Work with existing partners privately or explore opt-in profiles matched by Orbit.',
    icon: 'users',
    variant: 'dark',
  },
  {
    id: 'bento-deal-arena',
    eyebrow: 'Private Lanes',
    title: 'Multi-Supplier Deal Arena',
    description:
      'Run isolated supplier negotiations while Orbit compares quotes and awards full or split orders.',
    icon: 'layers',
    variant: 'dark',
  },
  {
    id: 'bento-inshippa-pay',
    title: 'Inshippa Pay',
    description:
      'Coordinate eligible cross-border payouts with Orbit invoice matching and status checks.',
    icon: 'wallet',
    variant: 'lime',
  },
  {
    id: 'bento-trade-records',
    title: 'Trade Records',
    description:
      'Organise POs, invoices and shipping docs with multilingual EN/ZH extraction.',
    icon: 'folder-kanban',
    variant: 'mint-mid',
  },
  {
    id: 'bento-controlled-rollout',
    title: 'Orbit Oversight',
    description:
      'Surface missing shipping paperwork, revised invoices and mismatches under human control.',
    icon: 'check-circle',
    variant: 'mint-pale',
  },
]

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Connect suppliers',
    summary: '',
    detail:
      'Invite partners you already trade with or browse opt-in public supplier profiles.',
    artifactLabel: 'Supplier Directory & Private Invite',
    statusBadge: 'Existing or Public',
  },
  {
    number: '02',
    title: 'Structure purchase',
    summary: '',
    detail:
      'Set product specs and timelines while Orbit structures uploaded quotes and files.',
    artifactLabel: 'Project #SP-104 · Orbit Extract',
    statusBadge: 'Specification Ready',
  },
  {
    number: '03',
    title: 'Compare in private lanes',
    summary: '',
    detail:
      'Compare isolated supplier offers side by side and award one or multiple suppliers.',
    artifactLabel: 'Deal Arena Comparison',
    statusBadge: 'Split or Full Award',
  },
  {
    number: '04',
    title: 'Coordinate payment',
    summary: '',
    detail:
      'Match approved invoices to eligible payout routes with upfront FX and fee clarity.',
    artifactLabel: 'Route Quote & Match Check',
    statusBadge: 'Eligible Workflow',
  },
  {
    number: '05',
    title: 'Follow settlement',
    summary: '',
    detail:
      'Keep payment confirmations, shipping records and analytics linked to every order.',
    artifactLabel: 'Linked Order & Orbit Log',
    statusBadge: 'End-to-End Record',
  },
]

export const DEAL_ARENA_LANES: DealArenaLane[] = [
  {
    id: 'lane-a',
    supplierLabel: 'Supplier Lane A',
    region: 'Guangzhou, China',
    unitPrice: 'USD 14.20 / unit',
    leadTime: '18 days production',
    moq: '500 units',
    awardAllocation: '60% Awarded (Order #PO-104A)',
    status: 'Awarded — Split',
    privateNote: 'Sees only Lane A messages, spec revisions and its own PO-104A payment record.',
  },
  {
    id: 'lane-b',
    supplierLabel: 'Supplier Lane B',
    region: 'Shenzhen, China',
    unitPrice: 'USD 14.85 / unit',
    leadTime: '12 days production',
    moq: '300 units',
    awardAllocation: '40% Awarded (Order #PO-104B)',
    status: 'Awarded — Split',
    privateNote: 'Sees only Lane B messages and its own PO-104B order; cannot view Lane A or C.',
  },
  {
    id: 'lane-c',
    supplierLabel: 'Supplier Lane C',
    region: 'Istanbul, Turkey',
    unitPrice: 'USD 15.60 / unit',
    leadTime: '15 days production',
    moq: '400 units',
    awardAllocation: 'Not awarded in this cycle',
    status: 'Quoted',
    privateNote: 'Private quote retained in project archive; no visibility into competing offers.',
  },
]

export const TRADE_ORIGIN_COUNTRIES: TradeCountryOption[] = [
  { name: 'Nigeria', defaultCurrency: 'NGN' },
  { name: 'Ghana', defaultCurrency: 'GHS' },
  { name: 'Kenya', defaultCurrency: 'KES' },
  { name: 'South Africa', defaultCurrency: 'ZAR' },
  { name: 'United Kingdom', defaultCurrency: 'GBP' },
  { name: 'United States', defaultCurrency: 'USD' },
  { name: 'Canada', defaultCurrency: 'CAD' },
  { name: 'European Union', defaultCurrency: 'EUR' },
  { name: 'United Arab Emirates', defaultCurrency: 'AED' },
  { name: 'Singapore', defaultCurrency: 'SGD' },
]

export const TRADE_DESTINATION_COUNTRIES: TradeCountryOption[] = [
  { name: 'China', defaultCurrency: 'CNY' },
  { name: 'United Kingdom', defaultCurrency: 'GBP' },
  { name: 'United States', defaultCurrency: 'USD' },
  { name: 'United Arab Emirates', defaultCurrency: 'AED' },
  { name: 'Turkey', defaultCurrency: 'TRY' },
  { name: 'India', defaultCurrency: 'INR' },
  { name: 'Germany', defaultCurrency: 'EUR' },
  { name: 'Japan', defaultCurrency: 'JPY' },
  { name: 'South Korea', defaultCurrency: 'KRW' },
  { name: 'Vietnam', defaultCurrency: 'VND' },
  { name: 'Singapore', defaultCurrency: 'SGD' },
  { name: 'Netherlands', defaultCurrency: 'EUR' },
]

export const TRADE_ORIGIN_CURRENCIES: TradeCurrencyOption[] = [
  { code: 'NGN', label: 'NGN — Nigerian Naira' },
  { code: 'USD', label: 'USD — US Dollar' },
  { code: 'GBP', label: 'GBP — British Pound' },
  { code: 'EUR', label: 'EUR — Euro' },
  { code: 'GHS', label: 'GHS — Ghanaian Cedi' },
  { code: 'KES', label: 'KES — Kenyan Shilling' },
  { code: 'ZAR', label: 'ZAR — South African Rand' },
  { code: 'AED', label: 'AED — UAE Dirham' },
  { code: 'CAD', label: 'CAD — Canadian Dollar' },
  { code: 'SGD', label: 'SGD — Singapore Dollar' },
]

export const TRADE_SETTLEMENT_CURRENCIES: TradeCurrencyOption[] = [
  { code: 'CNY', label: 'CNY — Chinese Yuan' },
  { code: 'USD', label: 'USD — US Dollar' },
  { code: 'GBP', label: 'GBP — British Pound' },
  { code: 'EUR', label: 'EUR — Euro' },
  { code: 'AED', label: 'AED — UAE Dirham' },
  { code: 'TRY', label: 'TRY — Turkish Lira' },
  { code: 'INR', label: 'INR — Indian Rupee' },
  { code: 'JPY', label: 'JPY — Japanese Yen' },
  { code: 'KRW', label: 'KRW — South Korean Won' },
  { code: 'VND', label: 'VND — Vietnamese Dong' },
  { code: 'SGD', label: 'SGD — Singapore Dollar' },
]

export const TRADE_DOCUMENTS: string[] = [
  'Proforma Invoice & PO',
  'Commercial Invoice',
  'Purchase Order & Packing List',
  'Bill of Lading / Waybill',
  'Form M & Import Reference',
]

export const TRADE_ROUTE_PRESETS: TradeRoutePreset[] = [
  {
    id: 'ng-cn',
    corridorLabel: 'Nigeria → China',
    originMarket: 'Nigeria',
    originCurrency: 'NGN',
    destinationMarket: 'China',
    settlementCurrency: 'CNY',
    documentFocus: 'Proforma Invoice & PO',
    note: 'Priority validation corridor: Nigeria–China is an initial validation focus; payout availability depends on provider and compliance approval.',
  },
  {
    id: 'ng-gb',
    corridorLabel: 'Nigeria → UK',
    originMarket: 'Nigeria',
    originCurrency: 'NGN',
    destinationMarket: 'United Kingdom',
    settlementCurrency: 'GBP',
    documentFocus: 'Commercial Invoice',
    note: 'Route availability depends on customer KYB verification, transaction purpose, corridor checks and approved payment partners.',
  },
  {
    id: 'gb-cn',
    corridorLabel: 'UK → China',
    originMarket: 'United Kingdom',
    originCurrency: 'GBP',
    destinationMarket: 'China',
    settlementCurrency: 'CNY',
    documentFocus: 'Purchase Order & Packing List',
    note: 'Multi-currency supplier coordination links purchase orders, quotations and eligible payout instructions in one record.',
  },
  {
    id: 'us-in',
    corridorLabel: 'US → India',
    originMarket: 'United States',
    originCurrency: 'USD',
    destinationMarket: 'India',
    settlementCurrency: 'INR',
    documentFocus: 'Commercial Invoice',
    note: 'Corridor quotes, FX rates, fees and cut-off windows are surfaced upfront prior to payment confirmation where supported.',
  },
  {
    id: 'ae-tr',
    corridorLabel: 'UAE → Turkey',
    originMarket: 'United Arab Emirates',
    originCurrency: 'AED',
    destinationMarket: 'Turkey',
    settlementCurrency: 'TRY',
    documentFocus: 'Bill of Lading / Waybill',
    note: 'Designed for cross-border supplier procurement—connecting supplier lanes, documents and payment eligibility checks.',
  },
]

export const ACCOUNT_EXPERIENCES: AccountExperience[] = [
  {
    type: 'personal',
    badge: 'Account Type 01',
    title: 'Personal',
    subtitle: 'Direct international purchases for individuals, without procurement complexity.',
    highlights: [
      'Known & public suppliers',
      'Direct enquiries & quotes',
      'Eligible payment tracking',
    ],
    ctaLabel: 'Explore Personal',
  },
  {
    type: 'business',
    badge: 'Account Type 02',
    title: 'Business',
    subtitle: 'Commercial sourcing, multi-supplier Deal Arena and team workflows.',
    highlights: [
      'Business KYB & Supplier Network',
      'Deal Arena split awards',
      'Team approvals & Orbit analytics',
    ],
    ctaLabel: 'Explore Business',
  },
]

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'verification-distinctions',
    title: 'Separate Statuses',
    description: 'Supplier listing, verification and payment eligibility remain distinct.',
    icon: 'badge-check',
  },
  {
    id: 'connected-records',
    title: 'Payment Visibility',
    description: 'Link every supplier order to payout status and beneficiary checks.',
    icon: 'activity',
  },
  {
    id: 'document-organisation',
    title: 'Verified Paperwork',
    description: 'Attach quotes, proforma invoices and POs directly to each trade.',
    icon: 'file-stack',
  },
  {
    id: 'controlled-access',
    title: 'Private Lane Control',
    description: 'Isolate supplier quotes and files with Orbit discrepancy flags.',
    icon: 'lock',
  },
]

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Supplier Network', href: '#platform' },
      { label: 'Deal Arena', href: '#deal-arena' },
      { label: 'Inshippa Pay', href: '#global-trade' },
      { label: 'Trade Records', href: '#how-it-works' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Personal', href: '#experiences' },
      { label: 'Business', href: '#experiences' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Trust & Visibility', href: '#trust' },
      { label: 'Talk to Our Team', href: '#contact', action: 'contact' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Inshippa', href: '#platform' },
      { label: 'Get Started', href: '#get-started', action: 'auth' },
      { label: 'Privacy & Terms Notice', href: '#legal', action: 'legal' },
    ],
  },
]

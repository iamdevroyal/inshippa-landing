import type {
  AccountExperience,
  BentoCard,
  CapabilityHighlight,
  DealArenaLane,
  FooterColumn,
  MegaMenuLink,
  NavItem,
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
    description: 'Discover opt-in public suppliers or bring trusted trading partners into one workspace.',
    icon: 'globe',
  },
  {
    id: 'multi-supplier-sourcing',
    title: 'Deal Arena & Orbit',
    description: 'Run private multi-supplier sourcing with Orbit quote analysis and spec comparison.',
    icon: 'git-branch',
  },
  {
    id: 'cross-border-payments',
    title: 'Financial Infrastructure',
    description: 'Coordinate eligible cross-border supplier payments with Orbit invoice matching.',
    icon: 'arrow-left-right',
  },
  {
    id: 'trade-visibility',
    title: 'Trade Management',
    description: 'Connect trade documents, risk checks and fulfilment tracking powered by Orbit.',
    icon: 'file-check',
  },
]

export const PLATFORM_BENTO_CARDS: BentoCard[] = [
  {
    id: 'bento-supplier-network',
    eyebrow: 'Existing Suppliers First · Orbit Sourcing',
    title: 'Supplier Network',
    description:
      'Invite existing suppliers privately or browse opt-in public discovery. Orbit Sourcing Intelligence helps interpret buyer needs and surface relevant supplier capabilities while listing, verification and eligibility stay separate.',
    icon: 'users',
    variant: 'dark',
  },
  {
    id: 'bento-deal-arena',
    eyebrow: 'Private Lanes · Orbit Comparison',
    title: 'Multi-Supplier Deal Arena',
    description:
      'Engage multiple suppliers in isolated private lanes within one project. Orbit normalises quotations, extracts specifications and flags price variances so you can award full or split orders cleanly.',
    icon: 'layers',
    variant: 'dark',
  },
  {
    id: 'bento-inshippa-pay',
    title: 'Inshippa Pay + Payment Intelligence',
    description:
      'Coordinate eligible cross-border supplier payments linked directly to orders, while Orbit validates invoice totals, checks beneficiary consistency and monitors payout status.',
    icon: 'wallet',
    variant: 'lime',
  },
  {
    id: 'bento-trade-records',
    title: 'Trade Records + Document Intelligence',
    description:
      'Keep quotations, purchase orders and shipping paperwork aligned. Orbit extracts structured bilingual (EN/ZH) fields, classifies files and tracks document versions.',
    icon: 'folder-kanban',
    variant: 'mint-mid',
  },
  {
    id: 'bento-controlled-rollout',
    title: 'Proactive Intelligence & Concierge',
    description:
      'Move beyond fragmented spreadsheets. Orbit watches for missing shipping docs, revised invoices and discrepancy flags—surfacing recommendations under human approval.',
    icon: 'check-circle',
    variant: 'mint-pale',
  },
]

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Connect with suppliers',
    summary: '',
    detail:
      'Start with the suppliers you already trust via private invitation, or browse opt-in public supplier profiles while keeping verification and payment eligibility clearly separated.',
    artifactLabel: 'Supplier Directory & Private Invite',
    statusBadge: 'Existing or Public Supplier',
  },
  {
    number: '02',
    title: 'Organise & structure your purchase',
    summary: '',
    detail:
      'Capture product specifications, quantities and timelines inside one parent sourcing project while Orbit Document Intelligence structures uploaded quotes and files.',
    artifactLabel: 'Parent Project #SP-104 · Orbit Extraction',
    statusBadge: 'Specification Ready',
  },
  {
    number: '03',
    title: 'Compare offers & spot discrepancies',
    summary: '',
    detail:
      'Receive supplier quotations inside isolated private lanes. Orbit compares unit terms, normalises specs and flags price or invoice anomalies before full or split award.',
    artifactLabel: 'Deal Arena + Orbit Comparison',
    statusBadge: 'Split or Full Award',
  },
  {
    number: '04',
    title: 'Coordinate eligible payments',
    summary: '',
    detail:
      'Obtain an available payment quote where corridor rules are satisfied. Orbit Payment Intelligence validates invoice-to-order totals and beneficiary consistency.',
    artifactLabel: 'Route Quote & Orbit Validation',
    statusBadge: 'Eligible Route Workflow',
  },
  {
    number: '05',
    title: 'Follow fulfilment & analytics',
    summary: '',
    detail:
      'Track payment progress, reconcile packing lists against orders and turn completed supplier cycles into clearer procurement analytics.',
    artifactLabel: 'Linked Order & Orbit Insights',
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

export const TRADE_ROUTE_PRESETS: TradeRoutePreset[] = [
  {
    id: 'ng-cn',
    corridorLabel: 'Nigeria → China',
    originCurrency: 'NGN',
    destinationMarket: 'China',
    settlementCurrency: 'CNY / USD',
    documentFocus: 'Proforma Invoice & PO',
    note: 'Validation corridor: Nigeria–China is an initial focus example, not an enabled live commercial payout guarantee.',
  },
  {
    id: 'ng-gb',
    corridorLabel: 'Cross-Border Supplier Purchase',
    originCurrency: 'USD',
    destinationMarket: 'United Kingdom',
    settlementCurrency: 'GBP',
    documentFocus: 'Commercial Invoice',
    note: 'Payment route availability depends on corridor, customer eligibility, purpose of payment, compliance checks and provider support.',
  },
  {
    id: 'eu-ae',
    corridorLabel: 'Multi-Market Trade Coordination',
    originCurrency: 'EUR',
    destinationMarket: 'UAE',
    settlementCurrency: 'AED',
    documentFocus: 'Purchase Order & Waybill',
    note: 'Designed for global trade coordination—keeping supplier records, documents and eligible payment workflows connected.',
  },
]

export const ACCOUNT_EXPERIENCES: AccountExperience[] = [
  {
    type: 'personal',
    badge: 'Account Type 01',
    title: 'Personal',
    subtitle:
      'For individuals and smaller-scale buyers sourcing products directly and coordinating international supplier purchases.',
    highlights: [
      'Discover public suppliers or connect with suppliers you already know outside the marketplace',
      'Send product enquiries and request clear supplier quotations',
      'Organise personal international purchases with linked documents',
      'Coordinate eligible payment workflows and keep full purchase history',
    ],
    ctaLabel: 'Explore Personal Workflow',
  },
  {
    type: 'business',
    badge: 'Account Type 02',
    title: 'Business',
    subtitle:
      'For companies and commercial buyers managing recurring supplier relationships, team approvals and multi-supplier sourcing.',
    highlights: [
      'Structured Supplier Network management and Business verification (KYB) workflows',
      'Multi-Supplier Deal Arena with private supplier lanes and split awards',
      'Team roles, internal purchase approvals and consolidated sourcing visibility',
      'Supplier-specific orders, connected payment records, documents and reporting',
    ],
    ctaLabel: 'Explore Business Workflow',
  },
]

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'verification-distinctions',
    title: 'Separate Listing, Verification & Eligibility',
    description:
      'Public supplier visibility is opt-in and never implies guaranteed authenticity, product quality, stock or payment eligibility.',
    icon: 'badge-check',
  },
  {
    id: 'connected-records',
    title: 'Connected Transaction & Payment Visibility',
    description:
      'Track each supplier order alongside its linked payment status, beneficiary checks and fulfilment milestones.',
    icon: 'activity',
  },
  {
    id: 'document-organisation',
    title: 'Organised Trade Documentation',
    description:
      'Keep quotations, proforma invoices, purchase orders and supporting trade records attached to the exact transaction.',
    icon: 'file-stack',
  },
  {
    id: 'controlled-access',
    title: 'Compliance Workflows & Controlled Access',
    description:
      'Supplier lanes, quotations and sensitive commercial documents remain isolated to authorised participants.',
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

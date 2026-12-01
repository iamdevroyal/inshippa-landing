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
    description: 'Discover public suppliers or bring your existing suppliers onto Inshippa.',
    icon: 'globe',
  },
  {
    id: 'multi-supplier-sourcing',
    title: 'Multi-Supplier Sourcing',
    description: 'Manage competitive sourcing across multiple supplier relationships.',
    icon: 'git-branch',
  },
  {
    id: 'cross-border-payments',
    title: 'Cross-Border Payments',
    description: 'Coordinate eligible international payment workflows.',
    icon: 'arrow-left-right',
  },
  {
    id: 'trade-visibility',
    title: 'Trade Visibility',
    description: 'Keep purchase records, documents and transaction progress connected.',
    icon: 'file-check',
  },
]

export const PLATFORM_BENTO_CARDS: BentoCard[] = [
  {
    id: 'bento-supplier-network',
    eyebrow: 'Existing Suppliers First',
    title: 'Supplier Network',
    description:
      'Find suppliers through optional public discovery or invite partners you already trade with. Listing, verification and payment eligibility remain separate, controlled statuses.',
    icon: 'users',
    variant: 'dark',
  },
  {
    id: 'bento-deal-arena',
    eyebrow: 'Private Lanes · Zero Leakage',
    title: 'Multi-Supplier Deal Arena',
    description:
      'Organise sourcing requirements, engage multiple suppliers in isolated private lanes, compare quotations side by side and award full or split orders.',
    icon: 'layers',
    variant: 'dark',
  },
  {
    id: 'bento-inshippa-pay',
    title: 'Inshippa Pay',
    description:
      'Coordinate eligible cross-border payment workflows through supported payment routes with clear status tracking linked to your supplier order.',
    icon: 'wallet',
    variant: 'lime',
  },
  {
    id: 'bento-trade-records',
    title: 'Trade Records',
    description:
      'Keep relevant quotations, purchase orders, payment updates, trade documents and fulfilment milestones connected in one place.',
    icon: 'folder-kanban',
    variant: 'mint-mid',
  },
  {
    id: 'bento-controlled-rollout',
    title: 'Structured Coordination',
    description:
      'Move beyond fragmented chats and spreadsheets without losing control of supplier relationships, approvals or commercial terms.',
    icon: 'check-circle',
    variant: 'mint-pale',
  },
]

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Connect with suppliers',
    summary: 'Discover public suppliers or invite your existing trading partners.',
    detail:
      'Start with the suppliers you already trust via private invitation, or browse opt-in public supplier profiles while keeping verification and payment eligibility clearly separated.',
    artifactLabel: 'Supplier Directory & Private Invite',
    statusBadge: 'Existing or Public Supplier',
  },
  {
    number: '02',
    title: 'Organise your purchase',
    summary: 'Create a structured purchase requirement or sourcing project.',
    detail:
      'Capture product specifications, quantities, target delivery windows and required trade documents inside a single parent sourcing project.',
    artifactLabel: 'Parent Sourcing Project #SP-104',
    statusBadge: 'Specification Ready',
  },
  {
    number: '03',
    title: 'Compare and agree',
    summary: 'Receive private quotations, negotiate and select suppliers.',
    detail:
      'Each invited supplier responds inside its own private lane. Compare commercial terms side by side and award one supplier or split across several.',
    artifactLabel: 'Consolidated Buyer Comparison',
    statusBadge: 'Split or Full Award',
  },
  {
    number: '04',
    title: 'Coordinate payment',
    summary: 'Obtain an eligible payment quote and initiate a supported route.',
    detail:
      'Where a route is supported and compliance checks are satisfied, review quote details and link the payment workflow directly to the awarded supplier order.',
    artifactLabel: 'Route Quote & Beneficiary Check',
    statusBadge: 'Eligible Route Workflow',
  },
  {
    number: '05',
    title: 'Follow the transaction',
    summary: 'Track payment progress, documents and fulfilment updates.',
    detail:
      'Keep invoices, purchase records, payment status updates and fulfilment milestones connected to each supplier-specific order.',
    artifactLabel: 'Linked Order & Fulfilment Log',
    statusBadge: 'End-to-End Record',
  },
]

export const DEAL_ARENA_LANES: DealArenaLane[] = [
  {
    id: 'lane-a',
    supplierLabel: 'Supplier Lane A',
    region: 'Guangzhou, China (Illustrative)',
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
    region: 'Shenzhen, China (Illustrative)',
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
    region: 'Istanbul, Turkey (Illustrative)',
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
    corridorLabel: 'Nigeria → China (Illustrative)',
    originCurrency: 'NGN',
    destinationMarket: 'China',
    settlementCurrency: 'CNY / USD',
    documentFocus: 'Proforma Invoice & PO',
    note: 'Illustrative validation corridor: Nigeria–China is an initial focus example, not an enabled live commercial payout guarantee.',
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

import type {
  OrbitArchitectureLayer,
  OrbitCapability,
  OrbitCharacteristic,
  OrbitNotificationExample,
  OrbitSegmentBenefit,
  OrbitWorkflowStage,
  PlatformPillar,
  RibbonCapabilityItem,
} from '@/types/landing'

export const PLATFORM_PILLARS: PlatformPillar[] = [
  {
    id: 'coordination',
    eyebrow: 'Pillar 01 · Coordinate',
    title: 'Trade Coordination',
    summary:
      'Organise supplier relationships, multi-supplier sourcing projects, commercial terms and trade documentation in one workspace.',
    points: [
      'Supplier Network & private invitations',
      'Multi-Supplier Deal Arena with isolated lanes',
      'Purchase orders, documents & lifecycle records',
    ],
    to: '/platform/deal-arena',
    ctaLabel: 'Explore Deal Arena',
  },
  {
    id: 'financial',
    eyebrow: 'Pillar 02 · Facilitate',
    title: 'Financial Infrastructure',
    summary:
      'Connect approved supplier obligations to eligible cross-border payment routes with upfront quote transparency and transaction tracking.',
    points: [
      'Eligible cross-border supplier payouts',
      'Corridor-specific quotes, fees & FX visibility',
      'Order-linked payment reconciliation & status',
    ],
    to: '/platform/payments',
    ctaLabel: 'Explore Inshippa Pay',
  },
  {
    id: 'orbit',
    eyebrow: 'Pillar 03 · Automate',
    title: 'Inshippa Orbit',
    summary:
      'The AI-powered trade intelligence and automation layer connecting sourcing, documents, risk indicators, payments and fulfilment.',
    points: [
      'Seven specialised intelligence capabilities',
      'Shared context across orders, docs & payouts',
      'Proactive discrepancy alerts with human oversight',
    ],
    to: '/orbit',
    ctaLabel: 'Explore Inshippa Orbit',
  },
]

export const RIBBON_CAPABILITIES: RibbonCapabilityItem[] = [
  { label: 'Supplier Network', tag: 'Core', icon: 'users' },
  { label: 'Private Deal Arena', tag: 'Core', icon: 'git-fork' },
  { label: 'Split-Award Orders', tag: 'Core', icon: 'split' },
  { label: 'Inshippa Pay Workflows', tag: 'Eligible Routes', icon: 'credit-card' },
  { label: 'Orbit Document Intelligence', tag: 'Orbit AI', icon: 'file-scan' },
  { label: 'Orbit Sourcing Intelligence', tag: 'Orbit AI', icon: 'search-check' },
  { label: 'Orbit Risk & Compliance', tag: 'Orbit AI', icon: 'shield-alert' },
  { label: 'Orbit Payment Intelligence', tag: 'Orbit AI', icon: 'wallet' },
  { label: 'Orbit Logistics Intelligence', tag: 'Planned', icon: 'package-check' },
  { label: 'Orbit Trade Concierge', tag: 'Orbit AI', icon: 'sparkles' },
  { label: 'Orbit Trade Analytics', tag: 'Orbit AI', icon: 'bar-chart-3' },
  { label: 'Connected Trade Records', tag: 'Core', icon: 'folder-kanban' },
]

export const ORBIT_CHARACTERISTICS: OrbitCharacteristic[] = [
  {
    id: 'contextual',
    title: 'Contextual Intelligence',
    description:
      'Understands the live relationships across buyers, suppliers, quotations, purchase orders, documents, payments and fulfilment records.',
    icon: 'network',
  },
  {
    id: 'collaborative',
    title: 'Collaborative Intelligence',
    description:
      'Seven specialised intelligence capabilities coordinate over shared trade context instead of acting as isolated single-purpose bots.',
    icon: 'git-merge',
  },
  {
    id: 'proactive',
    title: 'Proactive Intelligence',
    description:
      'Surfaces discrepancies, missing shipping paperwork, changed beneficiary details and outlier quotes for human review as events happen.',
    icon: 'bell-ring',
  },
  {
    id: 'action-oriented',
    title: 'Action-Oriented Intelligence',
    description:
      'Structures uploaded documents, populates comparison tables, drafts summaries and assists teams in initiating authorised platform workflows.',
    icon: 'zap',
  },
]

export const ORBIT_CAPABILITIES: OrbitCapability[] = [
  {
    id: 'document',
    code: 'A',
    title: 'Orbit Document Intelligence',
    shortTitle: 'Document Intelligence',
    description: 'Read, understand and structure the documents that power international trade.',
    icon: 'file-scan',
    statusBadge: 'Assisted Workflow · Rolling Out',
    capabilities: [
      'OCR and structured text extraction across PDFs and scanned files',
      'Automatic classification across quotes, invoices, POs and packing lists',
      'Invoice, proforma and quotation line-item extraction',
      'Purchase order interpretation and version tracking',
      'Packing list and shipping document comparison & reconciliation',
      'Multilingual document processing, including Chinese and English',
      'Detection of missing fields, quantity mismatches and discrepancies',
    ],
    collaboratesWith: ['Sourcing Intelligence', 'Risk & Compliance', 'Payment Intelligence'],
    boundaryNote:
      'AI extraction prepares structured fields for human confirmation before formal commercial approval.',
  },
  {
    id: 'sourcing',
    code: 'B',
    title: 'Orbit Sourcing Intelligence',
    shortTitle: 'Sourcing Intelligence',
    description:
      'Make clearer sourcing and procurement decisions with structured supplier and quotation analysis.',
    icon: 'search-check',
    statusBadge: 'Core Workflow Assist · Evolving',
    capabilities: [
      'Interpretation of buyer sourcing requirements into structured RFQs',
      'Opt-in public supplier matching and capability discovery',
      'Side-by-side multi-supplier quotation comparison across private lanes',
      'Product specification, MOQ and lead-time normalisation',
      'Unit pricing, currency and split-award scenario comparison',
      'Historical supplier responsiveness and performance insights',
      'Structured procurement review notes inside Deal Arena',
    ],
    collaboratesWith: ['Document Intelligence', 'Deal Arena', 'Trade Analytics'],
    boundaryNote:
      'Recommendations highlight commercial differences; buyers retain full supplier selection and award control.',
  },
  {
    id: 'risk',
    code: 'C',
    title: 'Orbit Risk and Compliance Intelligence',
    shortTitle: 'Risk & Compliance',
    description:
      'Identify inconsistencies and risk indicators across suppliers, documents and transaction instructions.',
    icon: 'shield-alert',
    statusBadge: 'Advisory Indicators · Human Review',
    capabilities: [
      'Supplier profile and onboarding information consistency assessment',
      'Cross-document discrepancy checks across PI, PO and invoices',
      'Beneficiary name and payout account detail comparison',
      'Sanctions and restricted-party screening via authorised providers',
      'Duplicate invoice and suspicious payment instruction change flags',
      'Corridor documentation completeness and compliance monitoring',
      'Clear risk alerts and structured summaries for compliance review',
    ],
    collaboratesWith: ['Document Intelligence', 'Payment Intelligence', 'Inshippa Compliance'],
    boundaryNote:
      'AI surfaces review indicators only—it never independently certifies suppliers, clears sanctions alerts or guarantees fraud prevention.',
  },
  {
    id: 'payment',
    code: 'D',
    title: 'Orbit Payment Intelligence',
    shortTitle: 'Payment Intelligence',
    description: 'Connect cross-border payments directly to the commercial obligations they settle.',
    icon: 'wallet',
    statusBadge: 'Corridor & Partner Dependent',
    capabilities: [
      'Invoice-to-payment matching against approved purchase orders',
      'Payment request validation and currency/amount consistency checks',
      'Duplicate payment detection before payout submission',
      'Funding reference and payment receipt interpretation',
      'Milestone-linked payment tracking from funding to credit evidence',
      'Automated reconciliation preparation across multi-supplier awards',
      'Clear financial transaction status summaries per supplier order',
    ],
    collaboratesWith: ['Document Intelligence', 'Risk & Compliance', 'Inshippa Pay'],
    boundaryNote:
      'Orbit prepares validations and status visibility; payments execute strictly via approved providers after compliance clearance.',
  },
  {
    id: 'logistics',
    code: 'E',
    title: 'Orbit Logistics and Fulfilment Intelligence',
    shortTitle: 'Logistics & Fulfilment',
    description: 'Understand and monitor what happens after an order is placed and payment is coordinated.',
    icon: 'package-check',
    statusBadge: 'Planned & Provider-Dependent',
    capabilities: [
      'Shipment document, waybill and bill-of-lading interpretation',
      'Ordered-versus-shipped quantity and packing-list reconciliation',
      'Shipment milestone tracking as logistics provider integrations activate',
      'Delay and missed-milestone detection for early exception handling',
      'Delivery confirmation tracking attached to trade records',
      'Logistics and landed-cost structure analysis as data permits',
    ],
    collaboratesWith: ['Document Intelligence', 'Trade Analytics', 'Trade Management'],
    boundaryNote:
      'Automated live carrier tracking depends on connected logistics providers; core document reconciliation ships ahead of live carrier feeds.',
  },
  {
    id: 'concierge',
    code: 'F',
    title: 'Orbit Trade Concierge',
    shortTitle: 'Trade Concierge',
    description:
      'A natural-language trade assistant that understands your workspace context and helps you navigate Inshippa.',
    icon: 'sparkles',
    statusBadge: 'Contextual Copilot · Planned Rollout',
    capabilities: [
      'Natural-language questions grounded in your orders, suppliers and docs',
      'Assisted RFQ creation, document uploads and supplier enquiry drafting',
      'Instant summaries of active Deal Arena negotiations and quote revisions',
      'Payment status and required-document explanations per corridor',
      'Guided initiation of authorised procurement or payment workflows',
      'Bilingual English and Chinese communication support',
    ],
    collaboratesWith: ['Intelligence Orchestrator', 'All Seven Orbit Capabilities'],
    boundaryNote:
      'Concierge operates strictly within user permissions and prepares authorised steps for explicit confirmation.',
  },
  {
    id: 'analytics',
    code: 'G',
    title: 'Orbit Trade Analytics',
    shortTitle: 'Trade Analytics',
    description: 'Transform historical trade records into structured purchasing and supplier intelligence.',
    icon: 'bar-chart-3',
    statusBadge: 'Progressive Insights',
    capabilities: [
      'Consolidated spend analysis across suppliers, categories and corridors',
      'Supplier quotation trends and fulfilment performance reporting',
      'Currency exposure and historical FX comparison summaries',
      'Landed-cost visibility across product, freight and fees where recorded',
      'Multi-project procurement reporting for finance and operations teams',
      'Forward procurement forecasting as historical transaction maturity grows',
    ],
    collaboratesWith: ['Sourcing Intelligence', 'Payment Intelligence', 'Logistics Intelligence'],
    boundaryNote:
      'Forecasting and benchmark analytics expand progressively as businesses accumulate verified transaction history.',
  },
]

export const ORBIT_ARCHITECTURE_LAYERS: OrbitArchitectureLayer[] = [
  {
    id: 'orbit-layer',
    step: '01',
    name: 'INSHIPPA ORBIT',
    role: 'Intelligent Trade Ecosystem Entry',
    detail:
      'Brings unified automation and decision support to buyers, procurement teams and operations without forcing users to stitch together external AI tools.',
    items: ['Natural-language requests', 'Event-driven trade monitors', 'Permission-scoped outputs'],
  },
  {
    id: 'orchestrator-layer',
    step: '02',
    name: 'ORBIT INTELLIGENCE ORCHESTRATOR',
    role: 'Coordinates Multi-Agent Workflows',
    detail:
      'Determines which specialised capabilities are needed for a document upload, quote comparison, payment check or user question and sequences them safely.',
    items: ['Task routing & planning', 'Cross-capability handoffs', 'Human-approval gates'],
  },
  {
    id: 'capabilities-layer',
    step: '03',
    name: 'SEVEN SPECIALISED INTELLIGENCE CAPABILITIES',
    role: 'Domain-Specific Execution',
    detail:
      'Document, Sourcing, Risk & Compliance, Payment, Logistics, Concierge and Analytics engines work in concert over shared commercial context.',
    items: ['Document · Sourcing · Risk', 'Payment · Logistics', 'Concierge · Analytics'],
  },
  {
    id: 'context-layer',
    step: '04',
    name: 'ORBIT SHARED TRADE CONTEXT',
    role: 'Authorised Memory Across the Transaction',
    detail:
      'Maintains authorised visibility across buyer workspaces, private supplier lanes, extracted line items, purchase orders, payout references and shipment files.',
    items: ['Workspace & role permissions', 'Private lane isolation preserved', 'Versioned audit trail'],
  },
  {
    id: 'core-layer',
    step: '05',
    name: 'INSHIPPA CORE PLATFORM',
    role: 'Commercial & Financial Infrastructure',
    detail:
      'Grounds intelligence directly in real Inshippa workflows: Supplier Network, Multi-Supplier Deal Arena, Inshippa Pay and Trade Management records.',
    items: ['Supplier Network', 'Deal Arena', 'Inshippa Pay · Trade Records'],
  },
]

export const ORBIT_WORKFLOW_STAGES: OrbitWorkflowStage[] = [
  {
    number: '01',
    stage: 'Sourcing',
    title: 'Structure requirements & evaluate Chinese suppliers',
    platformAction:
      'A Nigerian importer creates a parent sourcing project in Inshippa and selects invited partners plus relevant public profiles.',
    orbitAction:
      'Sourcing Intelligence structures product specs, compares MOQ and pricing expectations, and highlights compatible supplier options.',
    capabilitiesUsed: ['Sourcing Intelligence', 'Trade Concierge'],
    statusLabel: 'Illustrative Workflow Stage',
  },
  {
    number: '02',
    stage: 'Documentation',
    title: 'Extract bilingual quotes & proforma invoices',
    platformAction:
      'Invited suppliers in Guangzhou, Shenzhen and Ningbo upload proforma invoices and spec sheets inside isolated lanes.',
    orbitAction:
      'Document Intelligence reads English and Chinese PDFs, extracts SKU line items and normalises terms into structured records.',
    capabilitiesUsed: ['Document Intelligence'],
    statusLabel: 'Multilingual OCR Assist',
  },
  {
    number: '03',
    stage: 'Risk Assessment',
    title: 'Flag inconsistencies before approval',
    platformAction:
      'The importer Workspace prepares commercial approvals and beneficiary details for compliance review.',
    orbitAction:
      'Risk & Compliance Intelligence checks entity consistency, beneficiary account continuity and missing import documentation for team review.',
    capabilitiesUsed: ['Risk & Compliance Intelligence', 'Document Intelligence'],
    statusLabel: 'Human-Reviewed Flag',
  },
  {
    number: '04',
    stage: 'Deal Coordination',
    title: 'Compare offers & award split orders in Deal Arena',
    platformAction:
      'The buyer awards 60% to Supplier A and 40% to Supplier B in Deal Arena, generating separate purchase orders.',
    orbitAction:
      'Sourcing Intelligence models side-by-side landed terms and Trade Concierge summarises negotiation differences per private lane.',
    capabilitiesUsed: ['Sourcing Intelligence', 'Trade Concierge'],
    statusLabel: 'Private Lanes Preserved',
  },
  {
    number: '05',
    stage: 'Payments',
    title: 'Match approved invoices to eligible payment obligations',
    platformAction:
      'Where corridor and partner requirements are satisfied, approved orders link into Inshippa Pay workflows.',
    orbitAction:
      'Payment Intelligence validates invoice-to-PO totals, flags duplicate requests and monitors payout status toward final-credit evidence.',
    capabilitiesUsed: ['Payment Intelligence', 'Risk & Compliance'],
    statusLabel: 'Corridor & Eligibility Gated',
  },
  {
    number: '06',
    stage: 'Fulfilment',
    title: 'Reconcile packing lists & track shipment milestones',
    platformAction:
      'Suppliers attach commercial invoices, packing lists and booking references directly against their purchase orders.',
    orbitAction:
      'Logistics Intelligence reconciles ordered versus shipped quantities and monitors milestone expectations where provider feeds are connected.',
    capabilitiesUsed: ['Logistics Intelligence', 'Document Intelligence'],
    statusLabel: 'Planned Provider Integration',
  },
  {
    number: '07',
    stage: 'Analytics',
    title: 'Turn completed orders into procurement intelligence',
    platformAction:
      'All quotations, purchase orders, payment confirmations and delivery events remain stored in the Business workspace archive.',
    orbitAction:
      'Trade Analytics aggregates supplier turnaround times, category spend and currency history to inform future sourcing cycles.',
    capabilitiesUsed: ['Trade Analytics'],
    statusLabel: 'Cumulative Workspace View',
  },
]

export const ORBIT_PROACTIVE_ALERTS: OrbitNotificationExample[] = [
  {
    id: 'alert-revised-invoice',
    title: 'Revised Invoice Detected',
    whatHappened: 'Supplier Lane A uploaded Proforma Invoice #PI-204-R2 replacing #PI-204-R1.',
    detectedBy: 'Document Intelligence',
    recommendedAction: 'Review highlighted unit-price and payment-term diffs before PO sign-off.',
    severity: 'info',
    availabilityLabel: 'Document Diff Preview',
    recordRef: 'Order #PO-104A',
  },
  {
    id: 'alert-beneficiary-change',
    title: 'Beneficiary Account Changed',
    whatHappened: 'New invoice #PI-204-R2 specifies a different beneficiary bank account than verified vendor record.',
    detectedBy: 'Risk & Compliance Intelligence',
    recommendedAction: 'Hold payout approval and route beneficiary change through dual-control verification.',
    severity: 'attention',
    availabilityLabel: 'Compliance Review Trigger',
    recordRef: 'Vendor #SUP-882',
  },
  {
    id: 'alert-payment-mismatch',
    title: 'Payment Amount Mismatch',
    whatHappened: 'Submitted payment instruction (USD 18,900) exceeds approved invoice balance (USD 18,420).',
    detectedBy: 'Payment Intelligence',
    recommendedAction: 'Confirm whether updated freight charges apply or adjust instruction to match invoice.',
    severity: 'attention',
    availabilityLabel: 'Pre-Payout Check',
    recordRef: 'Pay Ref #PAY-410',
  },
  {
    id: 'alert-missing-shipping-docs',
    title: 'Missing Required Shipping Documents',
    whatHappened: 'Order #PO-104B marked dispatched, but Packing List and Commercial Invoice are not attached.',
    detectedBy: 'Logistics & Fulfilment Intelligence',
    recommendedAction: 'Send one-click document request inside Supplier Lane B before port clearance.',
    severity: 'review',
    availabilityLabel: 'Workflow Exception Alert',
    recordRef: 'Order #PO-104B',
  },
  {
    id: 'alert-missed-milestone',
    title: 'Expected Shipment Milestone Missed',
    whatHappened: 'Booking milestone passed expected departure window by 3 days with no carrier event update.',
    detectedBy: 'Logistics & Fulfilment Intelligence',
    recommendedAction: 'Request updated ETD from supplier or verify booking status with connected freight provider.',
    severity: 'review',
    availabilityLabel: 'Planned Provider Integration',
    recordRef: 'Shipment #SHP-309',
  },
  {
    id: 'alert-quote-outlier',
    title: 'Quotation Price Deviation Notice',
    whatHappened: 'Incoming quote sits 22% higher than comparable specification offers in Project #SP-104.',
    detectedBy: 'Sourcing Intelligence',
    recommendedAction: 'Inspect unit-breakdown & tooling fee assumptions alongside competing lane quotes.',
    severity: 'info',
    availabilityLabel: 'Deal Arena Comparison',
    recordRef: 'Project #SP-104',
  },
]

export const ORBIT_AUDIENCE_SEGMENTS: OrbitSegmentBenefit[] = [
  {
    segment: 'Small Importers',
    focus: 'Replace scattered chats and manual invoice checking with guided sourcing, document structure and clear payment visibility.',
  },
  {
    segment: 'Growing Businesses',
    focus: 'Standardise supplier records and risk checks as order frequency and team headcount scale.',
  },
  {
    segment: 'Established Importers',
    focus: 'Maintain structured audit trails, invoice-to-payment matching and beneficiary change controls across higher-value cycles.',
  },
  {
    segment: 'Procurement Teams',
    focus: 'Normalise complex supplier quotations across specifications, MOQs and currencies inside Deal Arena.',
  },
  {
    segment: 'Multi-Supplier Coordinators',
    focus: 'Run parallel private supplier negotiations and split-award tracking without leaking commercial context across lanes.',
  },
  {
    segment: 'Recurring Cross-Border Buyers',
    focus: 'Accumulate structured supplier performance and spend analytics across repeat international purchases.',
  },
]

export const ORBIT_PRACTICAL_BENEFITS: string[] = [
  'Less manual re-keying of supplier quotes, proforma invoices and packing lists',
  'Structured side-by-side supplier comparisons across private negotiation lanes',
  'Clearer end-to-end visibility linking documents, payments and order records',
  'Earlier identification of beneficiary mismatches, missing files and pricing shifts',
  'Organised procurement context accessible to authorised business team members',
  'Better-informed sourcing and payment decisions grounded in real transaction records',
]

export type AccountType = 'personal' | 'business'

export interface NavItem {
  label: string
  href: string
  hasMenu?: boolean
}

export interface MegaMenuLink {
  title: string
  description: string
  href: string
  icon: string
}

export interface CapabilityHighlight {
  id: string
  title: string
  description: string
  icon: string
}

export interface BentoCard {
  id: string
  title: string
  description: string
  icon: string
  variant: 'dark' | 'lime' | 'mint-mid' | 'mint-pale'
  eyebrow?: string
}

export interface WorkflowStep {
  number: string
  title: string
  summary: string
  detail: string
  artifactLabel: string
  statusBadge: string
}

export interface DealArenaLane {
  id: string
  supplierLabel: string
  region: string
  unitPrice: string
  leadTime: string
  moq: string
  awardAllocation: string
  status: 'Awarded — Split' | 'Awarded — Primary' | 'Quoted'
  privateNote: string
}

export interface TradeCountryOption {
  name: string
  defaultCurrency: string
}

export interface TradeCurrencyOption {
  code: string
  label: string
}

export interface TradeRoutePreset {
  id: string
  corridorLabel: string
  originMarket: string
  originCurrency: string
  destinationMarket: string
  settlementCurrency: string
  documentFocus: string
  note: string
}

export interface AccountExperience {
  type: AccountType
  badge: string
  title: string
  subtitle: string
  highlights: string[]
  ctaLabel: string
}

export interface TrustPillar {
  id: string
  title: string
  description: string
  icon: string
}

export interface FooterColumn {
  heading: string
  links: { label: string; href: string; action?: 'auth' | 'contact' | 'legal' }[]
}

export interface PlatformPillar {
  id: 'coordination' | 'financial' | 'orbit'
  eyebrow: string
  title: string
  summary: string
  points: string[]
  to: string
  ctaLabel: string
}

export interface RibbonCapabilityItem {
  label: string
  tag: string
  icon: string
}

export interface OrbitCharacteristic {
  id: string
  title: string
  description: string
  icon: string
}

export interface OrbitCapability {
  id: string
  code: string
  title: string
  shortTitle: string
  description: string
  icon: string
  statusBadge: string
  capabilities: string[]
  collaboratesWith: string[]
  boundaryNote: string
}

export interface OrbitArchitectureLayer {
  id: string
  step: string
  name: string
  role: string
  detail: string
  items: string[]
}

export interface OrbitWorkflowStage {
  number: string
  stage: string
  title: string
  platformAction: string
  orbitAction: string
  capabilitiesUsed: string[]
  statusLabel: string
}

export interface OrbitNotificationExample {
  id: string
  title: string
  whatHappened: string
  detectedBy: string
  recommendedAction: string
  severity: 'attention' | 'review' | 'info'
  availabilityLabel: string
  recordRef: string
}

export interface OrbitSegmentBenefit {
  segment: string
  focus: string
}

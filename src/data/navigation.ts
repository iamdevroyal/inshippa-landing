export interface DropdownItem {
  label: string
  description: string
  to: string
  icon: string
}

export interface PrimaryNavGroup {
  id: string
  label: string
  basePath: string
  matchPrefixes: string[]
  items: DropdownItem[]
}

export interface FooterLinkItem {
  label: string
  to: string
}

export interface FooterColumnGroup {
  heading: string
  links: FooterLinkItem[]
}

export const PRIMARY_NAV_GROUPS: PrimaryNavGroup[] = [
  {
    id: 'platform',
    label: 'Platform',
    basePath: '/platform',
    matchPrefixes: ['/platform'],
    items: [
      {
        label: 'Platform Overview',
        description: 'How supplier discovery, Deal Arena, payments and records connect.',
        to: '/platform',
        icon: 'layers',
      },
      {
        label: 'Supplier Network',
        description: 'Invite existing suppliers or explore opt-in public discovery.',
        to: '/platform/supplier-network',
        icon: 'users',
      },
      {
        label: 'Deal Arena',
        description: 'Run private multi-supplier sourcing projects and split awards.',
        to: '/platform/deal-arena',
        icon: 'git-fork',
      },
      {
        label: 'Inshippa Pay',
        description: 'Coordinate eligible cross-border trade payment workflows.',
        to: '/platform/payments',
        icon: 'credit-card',
      },
      {
        label: 'Trade Management',
        description: 'Keep quotations, purchase orders, documents and updates aligned.',
        to: '/platform/trade-management',
        icon: 'folder-kanban',
      },
      {
        label: 'Inshippa Orbit',
        description: 'AI-powered trade intelligence across documents, sourcing, risk and payouts.',
        to: '/orbit',
        icon: 'orbit',
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    basePath: '/solutions',
    matchPrefixes: ['/solutions'],
    items: [
      {
        label: 'Solutions Overview',
        description: 'Compare Personal and Business experiences side by side.',
        to: '/solutions',
        icon: 'sparkles',
      },
      {
        label: 'Personal',
        description: 'Organise individual international purchases and supplier quotes.',
        to: '/solutions/personal',
        icon: 'user',
      },
      {
        label: 'Business',
        description: 'Commercial sourcing, Deal Arena, approvals and team workflows.',
        to: '/solutions/business',
        icon: 'building',
      },
    ],
  },
  {
    id: 'global-trade',
    label: 'Global Trade',
    basePath: '/global-trade',
    matchPrefixes: ['/global-trade', '/trust'],
    items: [
      {
        label: 'Global Trade Network',
        description: 'Illustrative global markets, currencies and document flows.',
        to: '/global-trade',
        icon: 'globe',
      },
      {
        label: 'Trade Process',
        description: 'See how orders, documents and fulfilment connect across borders.',
        to: '/platform/trade-management',
        icon: 'file-text',
      },
      {
        label: 'Payment Coordination',
        description: 'Provider-neutral workflows for eligible supplier payouts.',
        to: '/platform/payments',
        icon: 'arrow-left-right',
      },
      {
        label: 'Trust & Security',
        description: 'Transparency, verification distinctions and privacy controls.',
        to: '/trust',
        icon: 'shield-check',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    basePath: '/resources',
    matchPrefixes: ['/resources', '/developers'],
    items: [
      {
        label: 'Knowledge Centre',
        description: 'Practical trade guidance, sourcing workflows and documentation.',
        to: '/resources',
        icon: 'book-open',
      },
      {
        label: 'FAQs',
        description: 'Searchable answers across Personal, Business and Deal Arena.',
        to: '/resources#faqs',
        icon: 'help-circle',
      },
      {
        label: 'Guides and Insights',
        description: 'Structured topic categories for suppliers and importers.',
        to: '/resources#guides',
        icon: 'compass',
      },
      {
        label: 'Developer Hub',
        description: 'Upcoming technical integration overview and contact path.',
        to: '/developers',
        icon: 'code',
      },
    ],
  },
  {
    id: 'about',
    label: 'About',
    basePath: '/about',
    matchPrefixes: ['/about', '/careers', '/contact'],
    items: [
      {
        label: 'About Inshippa',
        description: 'Our vision, mission and connected trade philosophy.',
        to: '/about',
        icon: 'info',
      },
      {
        label: 'Careers',
        description: 'Help build connected international trade infrastructure.',
        to: '/careers',
        icon: 'briefcase',
      },
      {
        label: 'Contact',
        description: 'Reach our team for business, corridor or partnership enquiries.',
        to: '/contact',
        icon: 'mail',
      },
    ],
  },
]

export const GLOBAL_FOOTER_COLUMNS: FooterColumnGroup[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Platform Overview', to: '/platform' },
      { label: 'Inshippa Orbit', to: '/orbit' },
      { label: 'Supplier Network', to: '/platform/supplier-network' },
      { label: 'Deal Arena', to: '/platform/deal-arena' },
      { label: 'Inshippa Pay', to: '/platform/payments' },
      { label: 'Trade Management', to: '/platform/trade-management' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Personal', to: '/solutions/personal' },
      { label: 'Business', to: '/solutions/business' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'Global Trade', to: '/global-trade' },
      { label: 'Trust & Security', to: '/trust' },
      { label: 'Resources', to: '/resources' },
      { label: 'FAQs', to: '/resources#faqs' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Inshippa', to: '/about' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
]

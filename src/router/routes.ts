import type { RouteRecordRaw } from 'vue-router'
import type { RouteSeoMeta } from '@/seo/types'
import HomePage from '@/pages/HomePage.vue'
import PlatformOverviewPage from '@/pages/PlatformOverviewPage.vue'
import OrbitPage from '@/pages/OrbitPage.vue'
import SupplierNetworkPage from '@/pages/SupplierNetworkPage.vue'
import DealArenaPage from '@/pages/DealArenaPage.vue'
import InshippaPayPage from '@/pages/InshippaPayPage.vue'
import TradeManagementPage from '@/pages/TradeManagementPage.vue'
import SolutionsOverviewPage from '@/pages/SolutionsOverviewPage.vue'
import PersonalSolutionPage from '@/pages/PersonalSolutionPage.vue'
import BusinessSolutionPage from '@/pages/BusinessSolutionPage.vue'
import GlobalTradePage from '@/pages/GlobalTradePage.vue'
import TrustSecurityPage from '@/pages/TrustSecurityPage.vue'
import ResourcesPage from '@/pages/ResourcesPage.vue'
import AboutPage from '@/pages/AboutPage.vue'
import CareersPage from '@/pages/CareersPage.vue'
import ContactPage from '@/pages/ContactPage.vue'
import DevelopersPage from '@/pages/DevelopersPage.vue'
import PrivacyPage from '@/pages/PrivacyPage.vue'
import TermsPage from '@/pages/TermsPage.vue'
import RegisterPage from '@/pages/RegisterPage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import ForgotPasswordPage from '@/pages/ForgotPasswordPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

declare module 'vue-router' {
  interface RouteMeta {
    seo?: RouteSeoMeta
  }
}

export const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      seo: {
        title: 'Inshippa — Your Gateway to Global Trade',
        description:
          'Global trade coordination, eligible cross-border payment workflows and AI-powered trade intelligence through Inshippa Orbit.',
        schemaType: 'WebPage',
        priority: '1.0',
        changefreq: 'weekly',
      },
    },
  },
  {
    path: '/orbit',
    name: 'orbit',
    component: OrbitPage,
    meta: {
      seo: {
        title: 'Inshippa Orbit | AI-Powered Trade Intelligence and Automation',
        description:
          'Discover Inshippa Orbit, the AI-powered intelligence ecosystem connecting trade documentation, sourcing, supplier assessment, payments and fulfilment.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Inshippa Orbit', path: '/orbit' },
        ],
        priority: '0.9',
        changefreq: 'weekly',
      },
    },
  },
  {
    path: '/platform',
    name: 'platform',
    component: PlatformOverviewPage,
    meta: {
      seo: {
        title: 'Platform Overview — Inshippa',
        description:
          'One connected platform uniting Supplier Network, Deal Arena, Inshippa Pay and Trade Management for international trade.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Platform', path: '/platform' },
        ],
        priority: '0.9',
        changefreq: 'weekly',
      },
    },
  },
  {
    path: '/platform/supplier-network',
    name: 'supplier-network',
    component: SupplierNetworkPage,
    meta: {
      seo: {
        title: 'Supplier Network — Inshippa',
        description:
          'Bring existing suppliers onto Inshippa or discover opt-in public suppliers with separate verification and eligibility controls.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Platform', path: '/platform' },
          { name: 'Supplier Network', path: '/platform/supplier-network' },
        ],
        priority: '0.8',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/platform/deal-arena',
    name: 'deal-arena',
    component: DealArenaPage,
    meta: {
      seo: {
        title: 'Deal Arena — Multi-Supplier Sourcing | Inshippa',
        description:
          'Run one sourcing project across multiple isolated private supplier lanes, compare offers and award full or split orders.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Platform', path: '/platform' },
          { name: 'Deal Arena', path: '/platform/deal-arena' },
        ],
        priority: '0.9',
        changefreq: 'weekly',
      },
    },
  },
  {
    path: '/platform/payments',
    name: 'payments',
    component: InshippaPayPage,
    meta: {
      seo: {
        title: 'Inshippa Pay — Cross-Border Trade Payment Coordination',
        description:
          'Coordinate eligible cross-border supplier payments within a structured purchasing and trade-record workflow.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Platform', path: '/platform' },
          { name: 'Inshippa Pay', path: '/platform/payments' },
        ],
        priority: '0.8',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/platform/trade-management',
    name: 'trade-management',
    component: TradeManagementPage,
    meta: {
      seo: {
        title: 'Trade Management — Connected Records | Inshippa',
        description:
          'Keep supplier records, quotations, purchase orders, payment updates, documents and fulfilment aligned.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Platform', path: '/platform' },
          { name: 'Trade Management', path: '/platform/trade-management' },
        ],
        priority: '0.8',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/solutions',
    name: 'solutions',
    component: SolutionsOverviewPage,
    meta: {
      seo: {
        title: 'Solutions — Personal & Business | Inshippa',
        description:
          'Compare Inshippa Personal for individual buyers and Inshippa Business for commercial sourcing and team workflows.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
        ],
        priority: '0.8',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/solutions/personal',
    name: 'solutions-personal',
    component: PersonalSolutionPage,
    meta: {
      seo: {
        title: 'Personal — Organised International Purchases | Inshippa',
        description:
          'Discover suppliers or bring in existing trading partners, request quotations and coordinate eligible purchases.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
          { name: 'Personal', path: '/solutions/personal' },
        ],
        priority: '0.8',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/solutions/business',
    name: 'solutions-business',
    component: BusinessSolutionPage,
    meta: {
      seo: {
        title: 'Business — Commercial Sourcing & Trade Control | Inshippa',
        description:
          'Supplier Network, Multi-Supplier Deal Arena, approvals, payment coordination and trade reporting for businesses.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
          { name: 'Business', path: '/solutions/business' },
        ],
        priority: '0.9',
        changefreq: 'weekly',
      },
    },
  },
  {
    path: '/global-trade',
    name: 'global-trade',
    component: GlobalTradePage,
    meta: {
      seo: {
        title: 'Global Trade Network — Inshippa',
        description:
          'Explore how Inshippa connects global buyers, suppliers, currencies and trade documentation workflows.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Global Trade', path: '/global-trade' },
        ],
        priority: '0.8',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/trust',
    name: 'trust',
    component: TrustSecurityPage,
    meta: {
      seo: {
        title: 'Trust & Security — Transparency & Control | Inshippa',
        description:
          'How Inshippa separates supplier listing, verification and payment eligibility while keeping commercial records private.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Trust & Security', path: '/trust' },
        ],
        priority: '0.8',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/resources',
    name: 'resources',
    component: ResourcesPage,
    meta: {
      seo: {
        title: 'Resources & Knowledge Centre — Inshippa',
        description:
          'Trade guides, product guides and searchable FAQs on suppliers, Deal Arena, payments and trade records.',
        schemaType: 'CollectionPage',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Resources', path: '/resources' },
        ],
        faqs: [
          {
            question: 'What is Inshippa?',
            answer:
              'Inshippa is a global trade payments and coordination platform that brings supplier relationships, sourcing, quotations, purchase coordination, eligible payment workflows and trade records into one workspace.',
          },
          {
            question: 'Can competing suppliers see each other’s quotes inside Deal Arena?',
            answer:
              'No. Deal Arena is not a public auction. Each supplier operates in an isolated private engagement lane and cannot view competitors’ quotations, messages or awards.',
          },
          {
            question: 'Does a public supplier listing mean the supplier is verified or payment-eligible?',
            answer:
              'No. Public listing, supplier verification and payment eligibility are separate statuses and are never presented as equivalent.',
          },
        ],
        priority: '0.8',
        changefreq: 'weekly',
      },
    },
  },
  {
    path: '/about',
    name: 'about',
    component: AboutPage,
    meta: {
      seo: {
        title: 'About Inshippa — Our Vision, Mission & Philosophy',
        description:
          'Learn how Inshippa is connecting fragmented international trade workflows into one transparent platform.',
        schemaType: 'AboutPage',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'About Inshippa', path: '/about' },
        ],
        priority: '0.7',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/careers',
    name: 'careers',
    component: CareersPage,
    meta: {
      seo: {
        title: 'Careers — Build the Future of Global Trade | Inshippa',
        description:
          'Explore Inshippa product areas and connect with our team about future opportunities.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ],
        priority: '0.6',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactPage,
    meta: {
      seo: {
        title: 'Contact — Talk to Our Team | Inshippa',
        description:
          'Reach Inshippa for business account, supplier network, payment corridor or partnership enquiries.',
        schemaType: 'ContactPage',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ],
        priority: '0.8',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/developers',
    name: 'developers',
    component: DevelopersPage,
    meta: {
      seo: {
        title: 'Developer Hub (Upcoming) — Inshippa',
        description:
          'Upcoming technical integration portal for Inshippa API documentation and developer support.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Developer Hub', path: '/developers' },
        ],
        priority: '0.5',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: PrivacyPage,
    meta: {
      seo: {
        title: 'Privacy Policy — Inshippa',
        description:
          'How Inshippa collects, uses, stores, shares and protects personal information across Personal and Business accounts.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ],
        priority: '0.4',
        changefreq: 'yearly',
      },
    },
  },
  {
    path: '/terms',
    name: 'terms',
    component: TermsPage,
    meta: {
      seo: {
        title: 'Terms of Service — Inshippa',
        description:
          'Terms governing access to and use of the Inshippa platform, Supplier Network, Deal Arena and Inshippa Pay workflows.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Terms of Service', path: '/terms' },
        ],
        priority: '0.4',
        changefreq: 'yearly',
      },
    },
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterPage,
    meta: {
      seo: {
        title: 'Create Account — Personal & Business Onboarding | Inshippa',
        description:
          'Start with Inshippa Personal for straightforward international purchases or configure an Inshippa Business workspace for Supplier Network, Deal Arena and KYB onboarding.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Create Account', path: '/register' },
        ],
        priority: '0.9',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: {
      seo: {
        title: 'Log In — Inshippa Account & Business Workspace',
        description:
          'Sign in to your Inshippa identity to access your Personal purchase history, Supplier Network and authorised Business workspaces.',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Log In', path: '/login' },
        ],
        priority: '0.7',
        changefreq: 'monthly',
      },
    },
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: ForgotPasswordPage,
    meta: {
      seo: {
        title: 'Reset Password — Inshippa',
        description: 'Reset your Inshippa account password using email verification.',
        noindex: true,
        omitFromSitemap: true,
      },
    },
  },
]

export const routes: RouteRecordRaw[] = [
  ...publicRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage,
    meta: {
      seo: {
        title: 'Page Not Found — Inshippa',
        description: 'The requested page could not be found on Inshippa.',
        noindex: true,
        omitFromSitemap: true,
      },
    },
  },
]

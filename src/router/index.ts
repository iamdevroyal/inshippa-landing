import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import PlatformOverviewPage from '@/pages/PlatformOverviewPage.vue'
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

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      title: 'Inshippa — Your Gateway to Global Trade',
      description:
        'Connect with suppliers, organise international purchases and manage cross-border trade payments through one connected platform.',
    },
  },
  {
    path: '/platform',
    name: 'platform',
    component: PlatformOverviewPage,
    meta: {
      title: 'Platform Overview — Inshippa',
      description:
        'One connected platform uniting Supplier Network, Deal Arena, Inshippa Pay and Trade Management.',
    },
  },
  {
    path: '/platform/supplier-network',
    name: 'supplier-network',
    component: SupplierNetworkPage,
    meta: {
      title: 'Supplier Network — Inshippa',
      description:
        'Bring existing suppliers onto Inshippa or discover opt-in public suppliers with separate verification and eligibility controls.',
    },
  },
  {
    path: '/platform/deal-arena',
    name: 'deal-arena',
    component: DealArenaPage,
    meta: {
      title: 'Deal Arena — Multi-Supplier Sourcing | Inshippa',
      description:
        'Run one sourcing project across multiple isolated supplier lanes, compare quotes privately and award full or split orders.',
    },
  },
  {
    path: '/platform/payments',
    name: 'payments',
    component: InshippaPayPage,
    meta: {
      title: 'Inshippa Pay — Cross-Border Trade Payment Coordination',
      description:
        'Coordinate eligible cross-border supplier payments within a structured purchasing and trade-record workflow.',
    },
  },
  {
    path: '/platform/trade-management',
    name: 'trade-management',
    component: TradeManagementPage,
    meta: {
      title: 'Trade Management — Connected Records | Inshippa',
      description:
        'Keep supplier records, quotations, purchase orders, payment updates, documents and fulfilment aligned.',
    },
  },
  {
    path: '/solutions',
    name: 'solutions',
    component: SolutionsOverviewPage,
    meta: {
      title: 'Solutions — Personal & Business | Inshippa',
      description:
        'Compare Inshippa Personal for individual buyers and Inshippa Business for commercial sourcing and team workflows.',
    },
  },
  {
    path: '/solutions/personal',
    name: 'solutions-personal',
    component: PersonalSolutionPage,
    meta: {
      title: 'Personal — Organised International Purchases | Inshippa',
      description:
        'Discover suppliers or bring in existing trading partners, request quotations and coordinate eligible purchases.',
    },
  },
  {
    path: '/solutions/business',
    name: 'solutions-business',
    component: BusinessSolutionPage,
    meta: {
      title: 'Business — Commercial Sourcing & Trade Control | Inshippa',
      description:
        'Supplier Network, Multi-Supplier Deal Arena, approvals, payment coordination and trade reporting for businesses.',
    },
  },
  {
    path: '/global-trade',
    name: 'global-trade',
    component: GlobalTradePage,
    meta: {
      title: 'Global Trade Network — Inshippa',
      description:
        'Explore how Inshippa connects global buyers, suppliers, currencies and trade documentation workflows.',
    },
  },
  {
    path: '/trust',
    name: 'trust',
    component: TrustSecurityPage,
    meta: {
      title: 'Trust & Security — Transparency & Control | Inshippa',
      description:
        'How Inshippa separates supplier listing, verification and payment eligibility while keeping commercial records private.',
    },
  },
  {
    path: '/resources',
    name: 'resources',
    component: ResourcesPage,
    meta: {
      title: 'Resources & Knowledge Centre — Inshippa',
      description:
        'Trade guides, product guides and searchable FAQs on suppliers, Deal Arena, payments and trade records.',
    },
  },
  {
    path: '/about',
    name: 'about',
    component: AboutPage,
    meta: {
      title: 'About Inshippa — Our Vision, Mission & Philosophy',
      description:
        'Learn how Inshippa is connecting fragmented international trade workflows into one transparent platform.',
    },
  },
  {
    path: '/careers',
    name: 'careers',
    component: CareersPage,
    meta: {
      title: 'Careers — Build the Future of Global Trade | Inshippa',
      description:
        'Explore Inshippa product areas and connect with our team about future opportunities.',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactPage,
    meta: {
      title: 'Contact — Talk to Our Team | Inshippa',
      description:
        'Reach Inshippa for business account, supplier network, payment corridor or partnership enquiries.',
    },
  },
  {
    path: '/developers',
    name: 'developers',
    component: DevelopersPage,
    meta: {
      title: 'Developer Hub (Upcoming) — Inshippa',
      description:
        'Future technical integration portal for Inshippa API documentation and developer support.',
    },
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: PrivacyPage,
    meta: {
      title: 'Privacy Policy — Inshippa',
      description:
        'How Inshippa collects, uses, stores, shares and protects personal information across Personal and Business accounts.',
    },
  },
  {
    path: '/terms',
    name: 'terms',
    component: TermsPage,
    meta: {
      title: 'Terms of Service — Inshippa',
      description:
        'Terms governing access to and use of the Inshippa platform, Supplier Network, Deal Arena and Inshippa Pay workflows.',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 96 }
    }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const title = (to.meta.title as string) || 'Inshippa — Your Gateway to Global Trade'
  const description =
    (to.meta.description as string) ||
    'Connect with suppliers, organise international purchases and manage cross-border trade payments through one connected platform.'
  document.title = title
  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc) metaDesc.setAttribute('content', description)
})

export default router

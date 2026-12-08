export interface NavItem {
  label: string
  to: string
}

export const siteConfig = {
  name: 'DAMYRA',
  tagline: 'Nigeria, Connected.',
  description:
    'DAMYRA helps people find trusted services, businesses, jobs and community opportunities across Nigeria.',
  state: 'Nigeria',
  email: 'hello@damyra.ng',
  phone: '+234 800 DAMYRA',
  url: 'https://damyra.ng',
  // Core platform modules — flat navigation, no submenus
  nav: [
    { label: 'Home', to: '/' },
    { label: 'Jobs', to: '/jobs' },
    { label: 'Businesses', to: '/business' },
    { label: 'Community', to: '/community' },
    { label: 'Watch', to: '/watch' },
    { label: 'Messages', to: '/messages' },
    { label: 'Services', to: '/services' },
    { label: 'Wallet', to: '/wallet' },
  ] as const satisfies readonly NavItem[],
}

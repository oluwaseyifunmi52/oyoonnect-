export type HomeCategory = 'Jobs' | 'Businesses' | 'Community'

export interface HomeUser {
  name: string
  role: string
  avatar: string
}

export interface HomeNotification {
  id: string
  title: string
  body: string
  createdAt: string
  read: boolean
  href: string
}

export interface HomeUpdate {
  id: string
  category: HomeCategory
  title: string
  description: string
  location: string
  state?: string
  createdAt: string
  href: string
  image: string
}

export interface HomeEvent {
  id: string
  title: string
  venue: string
  location: string
  state?: string
  startsAt: string
  endsAt: string
  href: string
}

export interface HomeSearchItem {
  id: string
  category: HomeCategory
  title: string
  description: string
  location: string
  href: string
  image?: string
  state?: string
}

export interface HomePlace {
  id: string
  name: string
  category: string
  description: string
  location: string
  latitude: number
  longitude: number
  href: string
}

export const homeMockUser: HomeUser = {
  name: 'Oluwaseyi Abayomi',
  role: 'User',
  avatar: '/images/mock-user-avatar.svg',
}

export const homeMockNotifications: HomeNotification[] = []

export const homeMockUpdates: HomeUpdate[] = []

export const homeMockEvents: HomeEvent[] = []

export const homeMockPlaces: HomePlace[] = []

export const homeMockMarketListings: never[] = []

export const homeMockSearchItems: HomeSearchItem[] = [
  { id: 'sample-job-lagos', category: 'Jobs', title: 'Sample job: Customer support assistant', description: 'Placeholder example listing. This is sample data, not a live vacancy.', location: 'Lagos, Lagos', state: 'Lagos', href: '/jobs' },
  { id: 'sample-business-lagos', category: 'Businesses', title: 'Sample business: Mainland Home Repairs', description: 'Placeholder example business. This is sample data, not a real provider.', location: 'Lagos, Lagos', state: 'Lagos', href: '/businesses' },
  { id: 'sample-place-lagos', category: 'Community', title: 'Sample place: Community learning centre', description: 'Placeholder example place. This is sample data, not a real venue.', location: 'Lagos, Lagos', state: 'Lagos', href: '/nearby' },
  { id: 'sample-job-abuja', category: 'Jobs', title: 'Sample job: Office administrator', description: 'Placeholder example listing. This is sample data, not a live vacancy.', location: 'Abuja, FCT', state: 'Federal Capital Territory', href: '/jobs' },
  { id: 'sample-business-abuja', category: 'Businesses', title: 'Sample business: Capital City Tailoring', description: 'Placeholder example business. This is sample data, not a real provider.', location: 'Abuja, FCT', state: 'Federal Capital Territory', href: '/businesses' },
  { id: 'sample-place-abuja', category: 'Community', title: 'Sample place: Neighbourhood sports ground', description: 'Placeholder example place. This is sample data, not a real venue.', location: 'Abuja, FCT', state: 'Federal Capital Territory', href: '/nearby' },
  { id: 'sample-job-kano', category: 'Jobs', title: 'Sample job: Delivery coordinator', description: 'Placeholder example listing. This is sample data, not a live vacancy.', location: 'Kano, Kano', state: 'Kano', href: '/jobs' },
  { id: 'sample-business-kano', category: 'Businesses', title: 'Sample business: Kano Phone Clinic', description: 'Placeholder example business. This is sample data, not a real provider.', location: 'Kano, Kano', state: 'Kano', href: '/businesses' },
  { id: 'sample-place-kano', category: 'Community', title: 'Sample place: Local market square', description: 'Placeholder example place. This is sample data, not a real venue.', location: 'Kano, Kano', state: 'Kano', href: '/nearby' },
  { id: 'sample-job-rivers', category: 'Jobs', title: 'Sample job: Junior bookkeeper', description: 'Placeholder example listing. This is sample data, not a live vacancy.', location: 'Port Harcourt, Rivers', state: 'Rivers', href: '/jobs' },
  { id: 'sample-business-rivers', category: 'Businesses', title: 'Sample business: Garden City Plumbers', description: 'Placeholder example business. This is sample data, not a real provider.', location: 'Port Harcourt, Rivers', state: 'Rivers', href: '/businesses' },
  { id: 'sample-place-rivers', category: 'Community', title: 'Sample place: Community meeting hall', description: 'Placeholder example place. This is sample data, not a real venue.', location: 'Port Harcourt, Rivers', state: 'Rivers', href: '/nearby' },
  { id: 'sample-job-enugu', category: 'Jobs', title: 'Sample job: Shop assistant', description: 'Placeholder example listing. This is sample data, not a live vacancy.', location: 'Enugu, Enugu', state: 'Enugu', href: '/jobs' },
  { id: 'sample-business-enugu', category: 'Businesses', title: 'Sample business: Coal City Electricals', description: 'Placeholder example business. This is sample data, not a real provider.', location: 'Enugu, Enugu', state: 'Enugu', href: '/businesses' },
  { id: 'sample-place-enugu', category: 'Community', title: 'Sample place: Public library', description: 'Placeholder example place. This is sample data, not a real venue.', location: 'Enugu, Enugu', state: 'Enugu', href: '/nearby' },
  { id: 'sample-job-kaduna', category: 'Jobs', title: 'Sample job: Sales associate', description: 'Placeholder example listing. This is sample data, not a live vacancy.', location: 'Kaduna, Kaduna', state: 'Kaduna', href: '/jobs' },
  { id: 'sample-business-kaduna', category: 'Businesses', title: 'Sample business: Kaduna Device Care', description: 'Placeholder example business. This is sample data, not a real provider.', location: 'Kaduna, Kaduna', state: 'Kaduna', href: '/businesses' },
  { id: 'sample-place-kaduna', category: 'Community', title: 'Sample place: Neighbourhood health centre', description: 'Placeholder example place. This is sample data, not a real venue.', location: 'Kaduna, Kaduna', state: 'Kaduna', href: '/nearby' },
]

const delay = (ms = 600) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

export async function loadHomeUser() { await delay(); return homeMockUser }
export async function loadHomeNotifications() { await delay(); return homeMockNotifications.map((item) => ({ ...item })) }
export async function loadHomeUpdates() { await delay(); return homeMockUpdates }
export async function loadHomeEvents() { await delay(); return homeMockEvents }

export function relativeTime(date: string, now = Date.now()): string {
  const minutes = Math.max(0, Math.floor((now - new Date(date).getTime()) / 60_000))
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}




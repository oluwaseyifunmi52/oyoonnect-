import { Link } from 'react-router-dom'
import { Building2, Clapperboard, Wallet, ShoppingBag, UserRound, Settings, Bell } from 'lucide-react'

const links = [
  { label: 'Businesses', to: '/businesses', icon: Building2 },
  { label: 'Watch', to: '/watch', icon: Clapperboard },
  { label: 'Wallet', to: '/wallet', icon: Wallet },
  { label: 'Marketplace', to: '/marketplace', icon: ShoppingBag },
  { label: 'Profile', to: '/profile', icon: UserRound },
  { label: 'Settings', to: '/settings', icon: Settings },
  { label: 'Notifications', to: '/notifications', icon: Bell },
]

export default function More() {
  return <main className="more-page"><h1>More from DAMYRA</h1><p>Choose another part of the community.</p><nav>{links.map(({ label, to, icon: Icon }) => <Link key={to} to={to}><Icon size={20} aria-hidden="true" />{label}</Link>)}</nav></main>
}

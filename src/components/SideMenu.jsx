import { ExternalLink, Heart, House, LayoutGrid, ShoppingBag, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { iconButton } from '../lib/styles.js'

const LANDING_URL = import.meta.env.VITE_LANDING_URL

const links = [
  { to: '/', label: 'Home', Icon: House },
  { to: '/categories', label: 'Categories', Icon: LayoutGrid },
  { to: '/library', label: 'My Library', Icon: Heart },
  { to: '/bag', label: 'My Bag', Icon: ShoppingBag },
]

/** Used twice: as the desktop sidebar, and inside the mobile drawer (which passes onNavigate to close itself). */
export default function SideMenu({ isCollapsed = false, onNavigate }) {
  const item = `flex min-h-12 items-center gap-3 rounded-lg border px-3 font-medium transition-colors ${isCollapsed ? 'justify-center' : ''}`
  const text = isCollapsed ? 'sr-only' : ''

  return (
    <div className="flex h-full flex-col gap-8 p-4">
      <div className="flex h-10 items-center justify-between">
        <Link to="/" onClick={onNavigate} className={`flex items-center gap-3 rounded-lg ${isCollapsed ? 'mx-auto' : ''}`}>
          <img src="/favicon.svg" alt="" width="40" height="40" className="size-10" />
          <span className={`font-display text-xl font-bold ${text}`}>GameVerse</span>
        </Link>
        {onNavigate && (
          <button type="button" onClick={onNavigate} aria-label="Close menu" className={iconButton}>
            <X className="size-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <nav aria-label="Main">
        <ul className="space-y-2">
          {links.map(({ to, label, Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                onClick={onNavigate}
                title={isCollapsed ? label : undefined}
                className={({ isActive }) =>
                  `${item} ${isActive ? 'border-primary bg-primary/10 text-primary' : 'border-transparent text-slate-300 hover:bg-raised hover:text-ink'}`
                }
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <span className={text}>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {LANDING_URL && (
        <a href={LANDING_URL} title={isCollapsed ? 'About GameVerse' : undefined} className={`${item} mt-auto border-transparent text-sm text-muted hover:bg-raised hover:text-ink`}>
          <ExternalLink className="size-5 shrink-0" aria-hidden="true" />
          <span className={text}>About GameVerse</span>
        </a>
      )}
    </div>
  )
}

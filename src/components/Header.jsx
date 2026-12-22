import { Heart, Menu, PanelLeftClose, PanelLeftOpen, ShoppingBag, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/useStore.js'
import { iconButton } from '../lib/styles.js'
import CountLink from './CountLink.jsx'

export default function Header({ isCollapsed, onToggleCollapsed, onOpenDrawer }) {
  const { wishlistGames, bagCount } = useStore()
  const CollapseIcon = isCollapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-1 border-b border-raised bg-surface px-3 sm:gap-2 sm:px-6 lg:px-8">
      <button type="button" onClick={onOpenDrawer} aria-label="Open menu" aria-haspopup="dialog" className={`${iconButton} lg:hidden`}>
        <Menu className="size-6" aria-hidden="true" />
      </button>
      <button type="button" onClick={onToggleCollapsed} aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} className={`${iconButton} -ml-3 max-lg:hidden`}>
        <CollapseIcon className="size-5" aria-hidden="true" />
      </button>
      <Link to="/" className="mr-auto rounded-md font-display text-lg font-bold lg:invisible">
        GameVerse
      </Link>

      <CountLink to="/library" label="My Library" count={wishlistGames.length} Icon={Heart} />
      <CountLink to="/bag" label="My Bag" count={bagCount} Icon={ShoppingBag} />

      {/* Plain text on purpose: the store has no accounts, so this is not a button. */}
      <div className="ml-1 flex items-center gap-2.5 border-l border-raised pl-3 sm:pl-4">
        <span className="grid size-9 place-items-center rounded-full bg-raised text-primary">
          <User className="size-5" aria-hidden="true" />
        </span>
        <p className="hidden text-sm leading-tight font-medium sm:block">
          Guest player
          <span className="block text-xs font-normal text-muted">Demo profile</span>
        </p>
      </div>
    </header>
  )
}

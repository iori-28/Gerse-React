import { ArrowRight, Check, ShoppingBag } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/useStore.js'
import { ghostButton, primaryButton } from '../lib/styles.js'

/** Add to bag, then "in bag" (opens the bag), then "in your library" once owned. `compact` is the card corner icon. */
export default function BagButton({ game, compact = false }) {
  const { addToBag, isInBag, isOwned } = useStore()
  const navigate = useNavigate()
  const corner = 'relative z-10 grid size-12 shrink-0 place-items-center rounded-tl-xl transition-colors'

  if (isOwned(game.slug)) {
    return compact ? null : (
      <Link to="/library" className={ghostButton}>
        <Check className="size-5 text-primary" aria-hidden="true" />
        In My Library
      </Link>
    )
  }

  const inBag = isInBag(game.slug)
  const label = inBag ? 'View in bag' : 'Add to bag'
  const Icon = compact ? (inBag ? Check : ShoppingBag) : inBag ? ArrowRight : ShoppingBag
  const look = compact
    ? `${corner} ${inBag ? 'bg-raised text-primary hover:text-ink' : 'bg-primary text-canvas hover:bg-cyan-400 active:bg-primary-hover'}`
    : inBag
      ? ghostButton
      : primaryButton

  // Stays one <button> in both states so keyboard focus survives the change. event.detail > 1 is the second half of a double-click.
  return (
    <button
      type="button"
      aria-label={`${label}: ${game.title}`}
      onClick={(event) => {
        if (!inBag) addToBag(game.slug)
        else if (event.detail < 2) navigate('/bag')
      }}
      className={look}
    >
      <Icon key={label} className={`size-5 ${inBag ? 'animate-pop' : ''}`} aria-hidden="true" />
      {!compact && label}
    </button>
  )
}

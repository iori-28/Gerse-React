import { Heart } from 'lucide-react'
import { useStore } from '../context/useStore.js'

/** Heart toggle. Owned games are already in the library, so they have no heart. */
export default function WishlistButton({ game, className, children }) {
  const { isWishlisted, isOwned, toggleWishlist } = useStore()
  if (isOwned(game.slug)) return null
  const isSaved = isWishlisted(game.slug)

  return (
    <button type="button" aria-pressed={isSaved} aria-label={children ? undefined : `Save ${game.title} to My Library`} onClick={() => toggleWishlist(game.slug)} className={className}>
      <Heart className={`size-5 ${isSaved ? 'animate-pop fill-primary text-primary' : ''}`} aria-hidden="true" />
      {children}
    </button>
  )
}

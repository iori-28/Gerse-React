import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import GameGrid from '../components/GameGrid.jsx'
import GameMeta from '../components/GameMeta.jsx'
import GameRow from '../components/GameRow.jsx'
import LibrarySection from '../components/LibrarySection.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Price from '../components/Price.jsx'
import { useStore } from '../context/useStore.js'
import { ghostButton, primaryButton } from '../lib/styles.js'
import { useDocumentTitle } from '../lib/useDocumentTitle.js'

export default function Library() {
  const { isLoading, wishlistGames, ownedGames, moveToBag, toggleWishlist, removeOwned } = useStore()
  const heading = useRef(null)
  useDocumentTitle('My Library')

  // The clicked row disappears, so give keyboard users a place to continue from.
  const act = (action, slug) => {
    action(slug)
    heading.current.focus()
  }
  const removeButton = (game, action) => (
    <button type="button" aria-label={`Remove ${game.title}`} onClick={() => act(action, game.slug)} className={ghostButton}>
      <Trash2 className="size-4" aria-hidden="true" />
      Remove
    </button>
  )

  return (
    <>
      <PageHeading ref={heading} title="My Library">
        Games you saved or own. The list is kept in this browser only.
      </PageHeading>

      {isLoading && <GameGrid />}

      {!isLoading && wishlistGames.length + ownedGames.length === 0 && (
        <EmptyState
          Icon={Heart}
          title="Your library is empty"
          action={
            <Link to="/categories" className={primaryButton}>
              Browse games
            </Link>
          }
        >
          Tap the heart on a game to save it here. Games from a demo checkout show up here too.
        </EmptyState>
      )}

      {ownedGames.length > 0 && (
        <LibrarySection title="Owned" games={ownedGames}>
          {(game) => (
            <GameRow game={game} details={<GameMeta game={game} />}>
              <span className="mr-auto rounded-full bg-primary/15 px-3 py-1 text-sm font-medium text-primary">Demo purchase</span>
              {removeButton(game, removeOwned)}
            </GameRow>
          )}
        </LibrarySection>
      )}

      {wishlistGames.length > 0 && (
        <LibrarySection title="Saved" games={wishlistGames}>
          {(game) => (
            <GameRow game={game} details={<Price game={game} />}>
              <button type="button" aria-label={`Move to bag: ${game.title}`} onClick={() => act(moveToBag, game.slug)} className={primaryButton}>
                <ShoppingBag className="size-4" aria-hidden="true" />
                Move to bag
              </button>
              {removeButton(game, toggleWishlist)}
            </GameRow>
          )}
        </LibrarySection>
      )}
    </>
  )
}

import { Link } from 'react-router-dom'
import { useStore } from '../context/useStore.js'
import BagButton from './BagButton.jsx'
import GameCover from './GameCover.jsx'
import GameMeta from './GameMeta.jsx'
import Price from './Price.jsx'
import WishlistButton from './WishlistButton.jsx'

/** The title link is stretched over the whole card; the heart and bag buttons sit above it. */
export default function GameCard({ game }) {
  const { isOwned } = useStore()

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-raised bg-surface shadow-sm transition duration-200 hover:border-primary hover:shadow-lg motion-safe:hover:-translate-y-1">
      <GameCover game={game} className="w-full" />
      <WishlistButton
        game={game}
        className="absolute top-2 right-2 z-10 grid size-11 place-items-center rounded-full bg-canvas/85 text-ink transition-colors hover:bg-canvas hover:text-primary"
      />
      {isOwned(game.slug) && (
        <span className="absolute top-3 right-3 rounded-full bg-canvas/90 px-3 py-1 text-xs font-semibold text-primary">Owned</span>
      )}

      <div className="@container flex grow flex-col p-4 pb-0">
        <GameMeta game={game} />
        <h3 className="mt-3 font-display text-lg leading-snug font-bold uppercase">
          <Link to={`/games/${game.slug}`} className="after:absolute after:inset-0">
            {game.title}
          </Link>
        </h3>
        <div className="-mr-4 mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="pb-4">
            <Price game={game} />
          </div>
          <BagButton game={game} compact />
        </div>
      </div>
    </article>
  )
}

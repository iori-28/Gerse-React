import { Play } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import BagButton from '../components/BagButton.jsx'
import GameCover from '../components/GameCover.jsx'
import GameGrid from '../components/GameGrid.jsx'
import GameMeta from '../components/GameMeta.jsx'
import Price from '../components/Price.jsx'
import TrailerModal from '../components/TrailerModal.jsx'
import WishlistButton from '../components/WishlistButton.jsx'
import { useStore } from '../context/useStore.js'
import { formatPrice } from '../lib/format.js'
import { ghostButton } from '../lib/styles.js'
import { useDocumentTitle } from '../lib/useDocumentTitle.js'
import NotFound from './NotFound.jsx'

export default function GameDetail() {
  const { slug } = useParams()
  const { games, isLoading, findGame } = useStore()
  const [isTrailerOpen, setIsTrailerOpen] = useState(false)
  const game = findGame(slug)
  useDocumentTitle(game?.title ?? (isLoading ? 'Loading game' : 'Page not found'))

  // Same genre first. A game that is alone in its genre shows featured games instead.
  const [related, relatedTitle] = useMemo(() => {
    const others = games.filter((other) => other.slug !== slug)
    const sameGenre = others.filter((other) => other.genre === game?.genre)
    return sameGenre.length > 0
      ? [sameGenre.slice(0, 4), `More ${game?.genre} games`]
      : [others.filter((other) => other.is_featured).slice(0, 4), 'Featured games']
  }, [games, game, slug])

  if (isLoading) {
    return (
      <div role="status" className="animate-pulse space-y-6">
        <span className="sr-only">Loading game</span>
        <div className="aspect-video w-full rounded-xl bg-surface lg:aspect-[21/9]" />
        <div className="h-10 w-2/3 rounded-lg bg-surface" />
        <div className="h-24 rounded-lg bg-surface" />
      </div>
    )
  }
  if (!game) return <NotFound />

  return (
    <>
      <GameCover game={game} loading="eager" className="w-full rounded-xl border border-raised lg:aspect-[21/9]" />

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <GameMeta game={game} className="w-fit" />
          <h1 className="mt-3 font-display text-3xl font-bold text-balance uppercase sm:text-4xl">{game.title}</h1>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate-200">{game.description}</p>
          <button type="button" onClick={() => setIsTrailerOpen(true)} className={`${ghostButton} mt-6`}>
            <Play className="size-4 fill-current" aria-hidden="true" />
            Trailer
          </button>
        </div>

        <section aria-label="Buy this game" className="rounded-xl border border-raised bg-surface p-5">
          <Price game={game} className="text-2xl" />
          {game.discount_percent > 0 && (
            <p className="mt-2 text-sm text-slate-300">You save {formatPrice(game.price - game.final_price)} on this game.</p>
          )}
          <div className="mt-5 grid gap-3">
            <BagButton game={game} />
            <WishlistButton game={game} className={ghostButton}>
              Save to My Library
            </WishlistButton>
          </div>
          <p className="mt-4 border-t border-raised pt-4 text-sm text-muted">
            Suitable for ages {game.age_rating_label}. Demo store: nothing is charged.
          </p>
        </section>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-12">
          <h2 id="related" className="mb-5 font-display text-2xl font-bold">
            {relatedTitle}
          </h2>
          <GameGrid games={related} />
        </section>
      )}

      {isTrailerOpen && <TrailerModal game={game} onClose={() => setIsTrailerOpen(false)} />}
    </>
  )
}

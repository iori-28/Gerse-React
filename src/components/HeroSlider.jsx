import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/useStore.js'
import { ghostButton, primaryButton } from '../lib/styles.js'
import GameCover from './GameCover.jsx'
import GameMeta from './GameMeta.jsx'
import Price from './Price.jsx'
import TrailerModal from './TrailerModal.jsx'

// Where a slide sits, by its distance from the active one. On phones only the active slide is visible.
const positions = {
  '-1': 'z-10 opacity-0 lg:opacity-100 lg:brightness-50 lg:[transform:translateX(-21%)_scale(.84)_rotateY(14deg)]',
  0: 'z-20',
  1: 'z-10 opacity-0 lg:opacity-100 lg:brightness-50 lg:[transform:translateX(21%)_scale(.84)_rotateY(-14deg)]',
}
const hidden = 'z-0 opacity-0 lg:[transform:scale(.7)]'

/** Moves only when the visitor asks (arrows, dots, arrow keys, swipe), so there is no auto-play to pause. */
export default function HeroSlider({ games }) {
  const { addToBag, isOwned } = useStore()
  const navigate = useNavigate()
  const [active, setActive] = useState(0)
  const [trailerGame, setTrailerGame] = useState(null)
  const touchStart = useRef(0)
  const count = games.length

  const move = (step) => setActive((current) => (current + step + count) % count)

  function handleKeyDown(event) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!step || trailerGame) return
    event.preventDefault()
    // The slide being left turns inert and would drop focus, so keep it on the carousel.
    if (event.target.closest('[data-slide]')) event.currentTarget.focus()
    move(step)
  }

  function handleTouchEnd(event) {
    const distance = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1)
  }

  function orderNow(game) {
    addToBag(game.slug)
    navigate('/bag')
  }

  const arrow =
    'grid size-11 place-items-center rounded-full border border-slate-500 bg-canvas/85 text-ink transition-colors hover:border-primary hover:text-primary lg:absolute lg:top-1/2 lg:z-30 lg:-translate-y-1/2'

  return (
    <section aria-roledescription="carousel" aria-label="Featured games" tabIndex={0} onKeyDown={handleKeyDown} className="relative rounded-xl">
      <p className="sr-only" aria-live="polite">
        Slide {active + 1} of {count}: {games[active].title}
      </p>

      {/* touch-pan-y: without it the browser may read a swipe to the right as "go back". */}
      <div
        className="grid touch-pan-y lg:perspective-distant"
        onTouchStart={(event) => (touchStart.current = event.touches[0].clientX)}
        onTouchEnd={handleTouchEnd}
      >
        {games.map((game, index) => {
          let offset = (index - active + count) % count
          if (offset > count / 2) offset -= count

          return (
            <article
              key={game.id}
              data-slide
              aria-roledescription="slide"
              aria-label={game.title}
              inert={offset !== 0}
              className={`relative col-start-1 row-start-1 mx-auto flex w-full flex-col sm:min-h-[27rem] sm:justify-end overflow-hidden rounded-xl border border-raised bg-surface shadow-xl shadow-black/40 transition duration-500 ease-out lg:w-[74%] ${positions[offset] ?? hidden}`}
            >
              <GameCover game={game} loading={index === 0 ? 'eager' : 'lazy'} className="w-full sm:absolute sm:inset-0 sm:h-full" />
              <div className="absolute inset-0 hidden bg-linear-to-r from-canvas/95 via-canvas/75 via-40% to-transparent to-80% sm:block" />

              <div className="relative p-5 sm:max-w-md sm:p-8">
                <GameMeta game={game} className="w-fit" />
                <h2 className="mt-3 font-display text-3xl leading-tight font-bold text-balance uppercase sm:text-4xl">
                  <Link to={`/games/${game.slug}`} className="rounded-sm hover:text-primary">
                    {game.title}
                  </Link>
                </h2>
                <p className="mt-3 line-clamp-2 text-slate-200">{game.description}</p>
                <div className="mt-4">
                  <Price game={game} className="text-2xl" />
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  {isOwned(game.slug) ? (
                    <Link to="/library" className={primaryButton}>
                      In My Library
                    </Link>
                  ) : (
                    <button type="button" onClick={() => orderNow(game)} className={`${primaryButton} uppercase`}>
                      Order now
                    </button>
                  )}
                  <button type="button" onClick={() => setTrailerGame(game)} className={`${ghostButton} bg-canvas/60`}>
                    <Play className="size-4 fill-current" aria-hidden="true" />
                    Trailer
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-between lg:justify-center">
        <button type="button" onClick={() => move(-1)} aria-label="Previous game" className={`${arrow} lg:left-3`}>
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
        <div className="flex">
          {games.map((game, index) => (
            <button
              key={game.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${game.title}`}
              aria-current={index === active}
              className="group grid h-8 place-items-center rounded-full px-1.5"
            >
              <span className={`h-2 rounded-full transition-all ${index === active ? 'w-8 bg-primary' : 'w-3 bg-slate-500 group-hover:bg-slate-300'}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next game" className={`${arrow} lg:right-3`}>
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
      </div>

      {trailerGame && <TrailerModal game={trailerGame} onClose={() => setTrailerGame(null)} />}
    </section>
  )
}

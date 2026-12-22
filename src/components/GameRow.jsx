import { Link } from 'react-router-dom'
import GameCover from './GameCover.jsx'

/** Horizontal card for lists in the bag and library. `children` holds the actions. */
export default function GameRow({ game, details, children }) {
  return (
    <article className="grid h-full grid-cols-[7rem_1fr] content-center gap-x-4 gap-y-3 rounded-xl border border-raised bg-surface p-4 sm:grid-cols-[11rem_1fr]">
      <GameCover game={game} className="w-full rounded-lg sm:row-span-2 sm:self-center" />
      <div className="@container min-w-0 space-y-3">
        <h3 className="font-display text-lg leading-snug font-bold uppercase">
          <Link to={`/games/${game.slug}`} className="rounded-sm hover:text-primary">
            {game.title}
          </Link>
        </h3>
        {details}
      </div>
      <div className="col-span-full flex flex-wrap items-center gap-3 sm:col-span-1 sm:col-start-2">{children}</div>
    </article>
  )
}

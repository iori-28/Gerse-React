import Rating from './Rating.jsx'

const pill = 'rounded-full bg-raised px-2 py-0.5 text-xs font-medium text-slate-200'

/** Genre and age pills, then the star rating (on its own line when the surrounding container is narrow). */
export default function GameMeta({ game, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      <span className={pill}>{game.genre}</span>
      <span className={pill}>
        <span className="sr-only">Ages </span>
        {game.age_rating_label}
      </span>
      <span className="ml-auto @max-[13.9rem]:basis-full">
        <Rating value={game.rating} />
      </span>
    </div>
  )
}

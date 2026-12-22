import { useStore } from '../context/useStore.js'
import GameCard from './GameCard.jsx'
import SkeletonCard from './SkeletonCard.jsx'

const grid = 'grid gap-5 sm:grid-cols-2 xl:grid-cols-4'

export default function GameGrid({ games }) {
  const { isLoading } = useStore()

  if (isLoading) {
    return (
      <div className={grid} role="status">
        <span className="sr-only">Loading games</span>
        {[1, 2, 3, 4].map((placeholder) => (
          <SkeletonCard key={placeholder} />
        ))}
      </div>
    )
  }

  return (
    <ul className={grid}>
      {games.map((game) => (
        <li key={game.id}>
          <GameCard game={game} />
        </li>
      ))}
    </ul>
  )
}

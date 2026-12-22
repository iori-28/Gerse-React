import { ArrowRight } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import GameGrid from '../components/GameGrid.jsx'
import HeroSlider from '../components/HeroSlider.jsx'
import { useStore } from '../context/useStore.js'
import { useDocumentTitle } from '../lib/useDocumentTitle.js'

export default function Home() {
  const { games, isLoading } = useStore()
  useDocumentTitle()

  const featured = useMemo(() => games.filter((game) => game.is_featured).slice(0, 6), [games])
  const promotions = useMemo(
    () => games.filter((game) => game.discount_percent > 0).sort((a, b) => b.discount_percent - a.discount_percent).slice(0, 8),
    [games],
  )

  return (
    <>
      <h1 className="sr-only">GameVerse, the family-friendly game store</h1>
      {isLoading && <div className="mx-auto min-h-[27rem] animate-pulse rounded-xl bg-surface lg:w-[74%]" />}
      {featured.length > 0 && <HeroSlider games={featured} />}

      {(isLoading || promotions.length > 0) && (
        <section aria-labelledby="promotions" className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h2 id="promotions" className="font-display text-2xl font-bold uppercase">
              Games on promotion
            </h2>
            <Link to="/categories?on_sale=1&sort=discount" className="flex min-h-11 items-center gap-2 rounded-md font-medium text-primary hover:text-cyan-300">
              View More Games
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <GameGrid games={promotions} />
        </section>
      )}
    </>
  )
}

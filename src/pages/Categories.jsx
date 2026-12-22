import { Search, SearchX } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import FilterPill from '../components/FilterPill.jsx'
import GameGrid from '../components/GameGrid.jsx'
import PageHeading from '../components/PageHeading.jsx'
import { useStore } from '../context/useStore.js'
import { AGE_OPTIONS, SORT_OPTIONS, filterGames, readFilters } from '../lib/catalog.js'
import { ghostButton } from '../lib/styles.js'
import { useDocumentTitle } from '../lib/useDocumentTitle.js'

const field = 'h-11 w-full rounded-lg border border-slate-600 bg-surface px-3 text-ink'

/** Filters live in the URL, so they survive a reload, work with Back and can be linked to. */
export default function Categories() {
  const { games, isLoading } = useStore()
  const [params, setParams] = useSearchParams()
  useDocumentTitle('Categories')

  const genres = useMemo(() => [...new Set(games.map((game) => game.genre))].sort((a, b) => a.localeCompare(b)), [games])
  const filters = useMemo(() => readFilters(params, genres), [params, genres])
  const results = useMemo(() => filterGames(games, filters), [games, filters])
  const hasFilters = [...params.keys()].some((key) => key !== 'sort')

  /** An empty value removes the filter from the URL. */
  function update(changes) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value)
          else next.delete(key)
        }
        return next
      },
      { replace: true },
    )
  }

  return (
    <>
      <PageHeading title="Categories">Search the catalog, or narrow it by genre, price and age.</PageHeading>

      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
          <label className="relative block">
            <span className="mb-1.5 block text-sm font-medium">Search</span>
            <Search className="pointer-events-none absolute bottom-3 left-3 size-5 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={filters.search}
              onChange={(event) => update({ search: event.target.value })}
              placeholder="Title, genre or description"
              className={`${field} pl-11 placeholder:text-muted`}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Max age rating</span>
            <select value={filters.maxAge ?? ''} onChange={(event) => update({ max_age: event.target.value })} className={field}>
              <option value="">All</option>
              {AGE_OPTIONS.map((age) => (
                <option key={age} value={age}>
                  {age}+
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Sort by</span>
            <select value={filters.sort} onChange={(event) => update({ sort: event.target.value })} className={field}>
              {SORT_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div role="group" aria-label="Genre" className="flex flex-wrap gap-2">
          <FilterPill isActive={!filters.genre} onClick={() => update({ genre: '' })}>
            All genres
          </FilterPill>
          {genres.map((genre) => (
            <FilterPill key={genre} isActive={filters.genre === genre} onClick={() => update({ genre })}>
              {genre}
            </FilterPill>
          ))}
        </div>

        {/* A free game is never discounted, so On Promotion and Free switch each other off. */}
        <div role="group" aria-label="Quick filters" className="flex flex-wrap gap-2">
          <FilterPill isActive={filters.onSale} onClick={() => update({ on_sale: filters.onSale ? '' : '1', free: '' })}>
            On Promotion
          </FilterPill>
          <FilterPill isActive={filters.free} onClick={() => update({ free: filters.free ? '' : '1', on_sale: '' })}>
            Free
          </FilterPill>
          <FilterPill isActive={filters.featured} onClick={() => update({ featured: filters.featured ? '' : '1' })}>
            Featured
          </FilterPill>
        </div>
      </div>

      <div className="mt-6 mb-4 flex min-h-11 items-center justify-between">
        <p role="status" className="text-slate-300">
          {isLoading ? 'Loading games' : `${results.length} ${results.length === 1 ? 'game' : 'games'} found`}
        </p>
        {hasFilters && results.length > 0 && (
          <button type="button" onClick={() => setParams({}, { replace: true })} className="min-h-11 rounded-md px-2 font-medium text-primary hover:text-cyan-300">
            Reset filters
          </button>
        )}
      </div>

      {!isLoading && results.length === 0 ? (
        <EmptyState
          Icon={SearchX}
          title="No games match these filters"
          action={
            <button type="button" onClick={() => setParams({}, { replace: true })} className={ghostButton}>
              Reset filters
            </button>
          }
        >
          Try a different search, or remove a filter to see more of the catalog.
        </EmptyState>
      ) : (
        <GameGrid games={results} />
      )}
    </>
  )
}

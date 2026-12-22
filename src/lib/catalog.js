const bySort = {
  featured: (a, b) => b.is_featured - a.is_featured,
  discount: (a, b) => b.discount_percent - a.discount_percent,
  rating: (a, b) => b.rating - a.rating,
  price_asc: (a, b) => a.final_price - b.final_price,
}

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'discount', label: 'Biggest Discount' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'price_asc', label: 'Price: Low–High' },
]

export const AGE_OPTIONS = [3, 7, 12, 16]

/** Turns the URL query string into filters. Unknown values fall back to "no filter", like the API does. */
export function readFilters(params, genres) {
  const maxAge = Number(params.get('max_age'))
  return {
    search: params.get('search') ?? '',
    genre: genres.includes(params.get('genre')) ? params.get('genre') : '',
    maxAge: AGE_OPTIONS.includes(maxAge) ? maxAge : null,
    onSale: params.get('on_sale') === '1',
    free: params.get('free') === '1',
    featured: params.get('featured') === '1',
    sort: Object.hasOwn(bySort, params.get('sort') ?? '') ? params.get('sort') : 'featured',
  }
}

export function filterGames(games, { search, genre, maxAge, onSale, free, featured, sort }) {
  const term = search.trim().toLowerCase()
  return games
    .filter(
      (game) =>
        (!term || `${game.title} ${game.genre} ${game.description}`.toLowerCase().includes(term)) &&
        (!genre || game.genre === genre) &&
        (!maxAge || game.age_rating <= maxAge) &&
        (!onSale || game.discount_percent > 0) &&
        (!free || game.final_price === 0) &&
        (!featured || game.is_featured),
    )
    .sort(bySort[sort])
}

import { games as localGames } from '../data/games.js'
import { formatPrice, getDiscountedPrice } from './format.js'

export const FALLBACK_COVER = '/images/cover-fallback.svg'

const localCovers = new Map(localGames.map((game) => [game.slug, game.cover_image_url]))

const numberBetween = (value, min, max) => {
  const number = value === null || value === '' ? NaN : Number(value)
  return number >= min && number <= max ? number : null
}

/** Checks one API record. Returns a game that is safe to render, or null when required fields are missing or wrong. */
export function normaliseGame(raw) {
  const price = numberBetween(raw?.price, 0, Number.MAX_SAFE_INTEGER)
  if (!raw?.slug || typeof raw.slug !== 'string' || !raw.title || typeof raw.title !== 'string' || price === null) return null

  const discount = numberBetween(raw.discount_percent, 0, 100) ?? 0
  const finalPrice = numberBetween(raw.final_price, 0, price) ?? getDiscountedPrice(price, discount)
  const age = numberBetween(raw.age_rating, 0, 21) ?? 0

  return {
    id: raw.id ?? raw.slug,
    title: raw.title,
    slug: raw.slug,
    genre: String(raw.genre ?? 'Other'),
    age_rating: age,
    age_rating_label: `${age}+`,
    price,
    price_label: formatPrice(price),
    discount_percent: discount,
    final_price: finalPrice,
    final_price_label: formatPrice(finalPrice),
    rating: numberBetween(raw.rating, 0, 5) ?? 0,
    cover_image_url: raw.cover_image_url || localCovers.get(raw.slug) || FALLBACK_COVER,
    trailer_url: raw.trailer_url || null,
    description: String(raw.description ?? ''),
    is_featured: Boolean(raw.is_featured),
  }
}

/**
 * API first, local catalog second. Never rejects: a slow, broken or empty API gives the local games instead.
 * shortcut: reads one page of 100 games, follow links.next when the catalog grows past that.
 */
export async function fetchGames(apiUrl, timeout = 3000) {
  try {
    const response = await fetch(`${apiUrl.replace(/\/+$/, '')}/api/games?per_page=100`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(timeout),
    })
    if (!response.ok) return localGames

    const { data } = await response.json()
    const games = data.map(normaliseGame).filter(Boolean)
    return games.length > 0 ? games : localGames
  } catch {
    return localGames
  }
}

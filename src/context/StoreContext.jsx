import { useEffect, useMemo, useState } from 'react'
import { games as localGames } from '../data/games.js'
import { fetchGames } from '../lib/api.js'
import { MAX_QUANTITY, parseSavedStore } from '../lib/savedStore.js'
import { StoreContext } from './useStore.js'

const API_URL = import.meta.env.VITE_API_URL
const STORAGE_KEY = 'gameverse-store'

function readSaved() {
  try {
    return parseSavedStore(localStorage.getItem(STORAGE_KEY))
  } catch {
    return parseSavedStore(null) // storage is blocked by the browser
  }
}

const without = (list, slug) => list.filter((item) => item !== slug)

function withoutKey(bag, slug) {
  const next = { ...bag }
  delete next[slug]
  return next
}

export function StoreProvider({ children }) {
  // null means "still loading". Without an API there is nothing to wait for.
  const [games, setGames] = useState(API_URL ? null : localGames)
  // Only slugs and quantities are saved, so a stored bag always shows today's price.
  const [saved, setSaved] = useState(readSaved)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    if (!API_URL) return
    let active = true
    fetchGames(API_URL).then((result) => active && setGames(result))
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    } catch {
      // Storage is blocked or full: the store keeps working in memory for this visit.
    }
  }, [saved])

  // Without this, a second open tab would overwrite the bag with its own older copy.
  useEffect(() => {
    const sync = (event) => event.key === STORAGE_KEY && setSaved(parseSavedStore(event.newValue))
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 3000)
    return () => clearTimeout(timer)
  }, [notice])

  const store = useMemo(() => {
    const bySlug = new Map((games ?? []).map((game) => [game.slug, game]))
    // Slugs that are not in the catalog stay saved but are not shown: the game may only exist in the API.
    const known = (slugs) => slugs.map((slug) => bySlug.get(slug)).filter(Boolean)
    const say = (text) => setNotice({ id: Date.now(), text })
    const titleOf = (slug) => bySlug.get(slug)?.title ?? 'Game'
    const isOwned = (slug) => saved.owned.includes(slug)

    const bagItems = known(Object.keys(saved.bag))
      .filter((game) => !isOwned(game.slug))
      .map((game) => ({ game, quantity: saved.bag[game.slug] }))

    return {
      games: games ?? [],
      isLoading: games === null,
      notice,

      bagItems,
      bagCount: bagItems.reduce((sum, item) => sum + item.quantity, 0),
      wishlistGames: known(saved.wishlist).filter((game) => !isOwned(game.slug)),
      ownedGames: known(saved.owned),

      findGame: (slug) => bySlug.get(slug),
      isOwned,
      isInBag: (slug) => slug in saved.bag && !isOwned(slug),
      isWishlisted: (slug) => saved.wishlist.includes(slug),

      addToBag(slug) {
        if (isOwned(slug)) return
        setSaved((current) => ({ ...current, bag: { ...current.bag, [slug]: current.bag[slug] ?? 1 } }))
        say(`${titleOf(slug)} is in your bag`)
      },
      setQuantity(slug, quantity) {
        const safe = Math.min(MAX_QUANTITY, Math.max(1, quantity))
        setSaved((current) => ({ ...current, bag: { ...current.bag, [slug]: safe } }))
      },
      removeFromBag(slug) {
        setSaved((current) => ({ ...current, bag: withoutKey(current.bag, slug) }))
        say(`${titleOf(slug)} removed from your bag`)
      },
      toggleWishlist(slug) {
        const isSaved = saved.wishlist.includes(slug)
        setSaved((current) => ({
          ...current,
          wishlist: isSaved ? without(current.wishlist, slug) : [...without(current.wishlist, slug), slug],
        }))
        say(`${titleOf(slug)} ${isSaved ? 'removed from' : 'saved to'} your library`)
      },
      moveToBag(slug) {
        setSaved((current) => ({
          ...current,
          wishlist: without(current.wishlist, slug),
          bag: { ...current.bag, [slug]: current.bag[slug] ?? 1 },
        }))
        say(`${titleOf(slug)} moved to your bag`)
      },
      removeOwned(slug) {
        setSaved((current) => ({ ...current, owned: without(current.owned, slug) }))
        say(`${titleOf(slug)} removed from your owned games`)
      },
      /** Simulated: moves the visible bag items into the owned list. Nothing is charged or sent. */
      checkout() {
        const slugs = bagItems.map((item) => item.game.slug)
        setSaved((current) => ({
          bag: Object.fromEntries(Object.entries(current.bag).filter(([slug]) => !slugs.includes(slug))),
          wishlist: current.wishlist.filter((slug) => !slugs.includes(slug)),
          owned: [...new Set([...current.owned, ...slugs])],
        }))
      },
    }
  }, [games, saved, notice])

  return <StoreContext value={store}>{children}</StoreContext>
}

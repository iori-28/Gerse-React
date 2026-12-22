import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { test } from 'node:test'
import { games } from '../data/games.js'
import { FALLBACK_COVER, fetchGames, normaliseGame } from './api.js'
import { filterGames, readFilters } from './catalog.js'
import { formatPrice, getBagTotals, getDiscountedPrice } from './format.js'
import { parseSavedStore } from './savedStore.js'
import { getTrailer } from './trailer.js'

const plain = (text) => text.replace(/\s/g, ' ')

test('local catalog prices and labels follow the shared formula', () => {
  assert.equal(games.length, 20)
  for (const game of games) {
    assert.equal(getDiscountedPrice(game.price, game.discount_percent), game.final_price, game.slug)
    assert.equal(plain(formatPrice(game.price)), game.price_label, game.slug)
    assert.equal(plain(formatPrice(game.final_price)), game.final_price_label, game.slug)
  }
})

test('bag totals add up with quantities and free games', () => {
  const items = [
    { game: { price: 149000, final_price: 74500 }, quantity: 2 },
    { game: { price: 0, final_price: 0 }, quantity: 3 },
  ]
  assert.deepEqual(getBagTotals(items), { subtotal: 298000, savings: 149000, total: 149000 })
  assert.deepEqual(getBagTotals([]), { subtotal: 0, savings: 0, total: 0 })
})

test('normaliseGame keeps good records, repairs optional fields and rejects bad ones', () => {
  const local = games[0]
  assert.equal(normaliseGame({ ...local, cover_image_url: null }).cover_image_url, local.cover_image_url)
  assert.equal(normaliseGame({ ...local, slug: 'brand-new', cover_image_url: null }).cover_image_url, FALLBACK_COVER)

  const repaired = normaliseGame({ slug: 'a', title: 'A', price: '100000', discount_percent: 25, rating: '4.5' })
  assert.equal(repaired.final_price, 75000)
  assert.equal(repaired.rating, 4.5)
  assert.equal(repaired.trailer_url, null)

  for (const bad of [null, {}, { slug: 'a', title: 'A' }, { slug: 'a', title: 'A', price: -1 }, { slug: 'a', title: 'A', price: 'x' }]) {
    assert.equal(normaliseGame(bad), null)
  }
})

test('fetchGames uses the API when it answers and the local catalog when it does not', async (t) => {
  const answers = {
    '/good/api/games?per_page=100': [200, JSON.stringify({ data: [{ ...games[0], title: 'From API' }, { broken: true }] })],
    '/shape/api/games?per_page=100': [200, JSON.stringify({ games: [] })],
    '/empty/api/games?per_page=100': [200, JSON.stringify({ data: [] })],
    '/html/api/games?per_page=100': [200, '<!doctype html>'],
    '/error/api/games?per_page=100': [500, '{}'],
  }
  const server = createServer((request, response) => {
    if (!answers[request.url]) return // never answers: the slow server case
    const [status, body] = answers[request.url]
    response.writeHead(status).end(body)
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => {
    server.closeAllConnections()
    server.close()
  })
  const origin = `http://127.0.0.1:${server.address().port}`

  const live = await fetchGames(`${origin}/good/`)
  assert.deepEqual(live.map((game) => game.title), ['From API'])
  for (const path of ['shape', 'empty', 'html', 'error']) assert.equal(await fetchGames(`${origin}/${path}`), games, path)
  assert.equal(await fetchGames(`${origin}/slow`, 100), games)
  assert.equal(await fetchGames('http://127.0.0.1:1'), games)
})

test('catalog filters combine, sort by the price the customer pays, and ignore unknown values', () => {
  const genres = [...new Set(games.map((game) => game.genre))]
  const run = (query) => filterGames(games, readFilters(new URLSearchParams(query), genres))

  assert.equal(run('').length, 20)
  assert.equal(run('genre=Nope&sort=toString&max_age=5').length, 20)
  assert.deepEqual(run('genre=Racing&on_sale=1&sort=price_asc').map((game) => game.slug), ['turbo-snail-rally', 'galaxy-go-karts'])
  assert.ok(run('max_age=3').every((game) => game.age_rating === 3))
  assert.equal(run('sort=discount')[0].slug, 'turbo-snail-rally')
  assert.equal(run('search=SNAIL').length, 1)
})

test('saved store survives corrupt data', () => {
  const empty = { bag: {}, wishlist: [], owned: [] }
  for (const text of [null, '', '{oops', '[]', '"text"', '{"bag":7,"wishlist":{}}']) assert.deepEqual(parseSavedStore(text), empty)
  assert.deepEqual(parseSavedStore('{"bag":{"a":2,"b":-1,"c":"3","d":99},"wishlist":["a","a",5],"owned":["b"]}'), {
    bag: { a: 2 },
    wishlist: ['a'],
    owned: ['b'],
  })
})

test('trailers accept only http(s) and embed YouTube without cookies', () => {
  const embed = { embedUrl: 'https://www.youtube-nocookie.com/embed/abcdefghijk' }
  assert.deepEqual(getTrailer('https://www.youtube.com/watch?v=abcdefghijk&t=5'), embed)
  assert.deepEqual(getTrailer('https://youtu.be/abcdefghijk'), embed)
  assert.deepEqual(getTrailer('https://example.com/t.mp4'), { linkUrl: 'https://example.com/t.mp4', host: 'example.com' })
  for (const bad of [null, '', 'not a url', 'javascript:alert(1)', 'data:text/html,x']) assert.equal(getTrailer(bad), null)
})

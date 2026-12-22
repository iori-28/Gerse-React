import { CircleCheckBig, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CheckoutModal from '../components/CheckoutModal.jsx'
import EmptyState from '../components/EmptyState.jsx'
import GameGrid from '../components/GameGrid.jsx'
import GameRow from '../components/GameRow.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Price from '../components/Price.jsx'
import { useStore } from '../context/useStore.js'
import { formatPrice, getBagTotals } from '../lib/format.js'
import { MAX_QUANTITY } from '../lib/savedStore.js'
import { ghostButton, iconButton, primaryButton } from '../lib/styles.js'
import { useDocumentTitle } from '../lib/useDocumentTitle.js'

export default function Bag() {
  const { isLoading, bagItems, bagCount, setQuantity, removeFromBag, checkout } = useStore()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const heading = useRef(null)
  useDocumentTitle('My Bag')

  const { subtotal, savings, total } = getBagTotals(bagItems)

  function remove(slug) {
    removeFromBag(slug)
    heading.current.focus()
  }

  function confirmCheckout() {
    checkout()
    setIsCheckingOut(false)
    setIsDone(true)
  }

  // Runs after the modal is gone: the page behind an open modal cannot take focus.
  useEffect(() => {
    if (isDone) heading.current.focus()
  }, [isDone])

  return (
    <>
      <PageHeading ref={heading} title="My Bag">
        {bagCount > 0 ? `${bagCount} ${bagCount === 1 ? 'copy' : 'copies'} ready for the demo checkout.` : 'Games you add are kept in this browser.'}
      </PageHeading>

      {isLoading && <GameGrid />}

      {!isLoading && bagItems.length === 0 && (
        <div role="status">
          {isDone ? (
            <EmptyState
              Icon={CircleCheckBig}
              title="Demo order complete"
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <Link to="/library" className={primaryButton}>
                    Open My Library
                  </Link>
                  <Link to="/categories" className={ghostButton}>
                    Keep browsing
                  </Link>
                </div>
              }
            >
              Nothing was charged. Your games are now listed as owned in My Library.
            </EmptyState>
          ) : (
            <EmptyState
              Icon={ShoppingBag}
              title="Your bag is empty"
              action={
                <Link to="/categories" className={primaryButton}>
                  Browse games
                </Link>
              }
            >
              Add a game from the store and it will wait for you here.
            </EmptyState>
          )}
        </div>
      )}

      {bagItems.length > 0 && (
        <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
          <ul className="space-y-4">
            {bagItems.map(({ game, quantity }) => (
              <li key={game.id}>
                <GameRow game={game} details={<Price game={game} />}>
                  <div role="group" aria-label={`Quantity of ${game.title}`} className="flex items-center rounded-lg border border-slate-600">
                    <button type="button" aria-label="One less" disabled={quantity === 1} onClick={() => setQuantity(game.slug, quantity - 1)} className={iconButton}>
                      <Minus className="size-4" aria-hidden="true" />
                    </button>
                    <output className="w-8 text-center font-semibold">{quantity}</output>
                    <button type="button" aria-label="One more" disabled={quantity === MAX_QUANTITY} onClick={() => setQuantity(game.slug, quantity + 1)} className={iconButton}>
                      <Plus className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <button type="button" aria-label={`Remove ${game.title}`} onClick={() => remove(game.slug)} className={iconButton}>
                    <Trash2 className="size-5" aria-hidden="true" />
                  </button>
                  {quantity > 1 && <p className="ml-auto text-sm text-slate-300">Total {formatPrice(game.final_price * quantity)}</p>}
                </GameRow>
              </li>
            ))}
          </ul>

          <section aria-labelledby="summary" className="rounded-xl border border-raised bg-surface p-5 xl:sticky xl:top-24">
            <h2 id="summary" className="font-display text-xl font-bold">
              Order summary
            </h2>
            <dl className="mt-4 space-y-3">
              <div className="flex justify-between">
                <dt className="text-slate-300">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              {savings > 0 && (
                <div className="flex justify-between">
                  <dt className="text-slate-300">Promo savings</dt>
                  <dd className="font-medium text-orange-400">-{formatPrice(savings)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-raised pt-4 font-display text-xl font-bold">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            <button type="button" onClick={() => setIsCheckingOut(true)} className={`${primaryButton} mt-5 w-full`}>
              Demo checkout
            </button>
            <p className="mt-3 text-center text-sm text-muted">Simulated. No payment is taken.</p>
          </section>
        </div>
      )}

      {isCheckingOut && <CheckoutModal items={bagItems} total={total} onConfirm={confirmCheckout} onClose={() => setIsCheckingOut(false)} />}
    </>
  )
}

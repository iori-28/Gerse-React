import { FlaskConical, X } from 'lucide-react'
import { formatPrice } from '../lib/format.js'
import { ghostButton, iconButton, primaryButton } from '../lib/styles.js'
import Modal from './Modal.jsx'

export default function CheckoutModal({ items, total, onConfirm, onClose }) {
  return (
    <Modal label="Demo checkout" onClose={onClose} className="m-auto w-[calc(100%-2rem)] max-w-lg animate-rise rounded-xl border">
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Demo checkout</h2>
          <button type="button" onClick={onClose} aria-label="Close checkout" className={iconButton}>
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 flex gap-3 rounded-lg border border-primary/50 bg-primary/10 p-4 text-sm">
          <FlaskConical className="size-5 shrink-0 text-primary" aria-hidden="true" />
          This is a simulation. You will not be charged, and no card or bank details are asked for. Your games move to My Library on this device.
        </p>

        <ul className="mt-5 max-h-56 space-y-3 overflow-y-auto pr-2">
          {items.map(({ game, quantity }) => (
            <li key={game.id} className="flex justify-between gap-4">
              <span>
                {game.title} <span className="text-muted">× {quantity}</span>
              </span>
              <span className="shrink-0 font-medium">{formatPrice(game.final_price * quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex justify-between border-t border-raised pt-4 font-display text-xl font-bold">
          Total <span>{formatPrice(total)}</span>
        </p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className={ghostButton}>
            Back to bag
          </button>
          <button type="button" onClick={onConfirm} className={primaryButton}>
            Complete demo order
          </button>
        </div>
      </div>
    </Modal>
  )
}

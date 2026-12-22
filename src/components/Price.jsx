/** Discount pill, struck-through original price and the price to pay. */
export default function Price({ game, className = 'text-lg' }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {game.discount_percent > 0 && (
        <>
          <span className="rounded-md bg-promo px-2 py-0.5 text-sm font-bold text-canvas">
            <span className="sr-only">Discount </span>-{game.discount_percent}%
          </span>
          <s className="text-sm text-slate-300">
            <span className="sr-only">Original price </span>
            {game.price_label}
          </s>
        </>
      )}
      <span className={`font-display font-bold ${className}`}>{game.final_price_label}</span>
    </p>
  )
}

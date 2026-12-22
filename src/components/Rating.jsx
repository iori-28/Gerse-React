import { Star } from 'lucide-react'

const stars = (color) => (
  <span className={`flex ${color}`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star key={star} className="size-3.5 shrink-0 fill-current" />
    ))}
  </span>
)

/** Gold stars cut off at the rating, on top of grey ones, so 4.6 really fills 4.6 stars. */
export default function Rating({ value }) {
  return (
    <span className="flex items-center gap-1 text-sm font-medium">
      <span className="relative" aria-hidden="true">
        {stars('text-slate-600')}
        <span className="absolute inset-0 overflow-hidden" style={{ width: `${value * 20}%` }}>
          {stars('text-amber-500')}
        </span>
      </span>
      <span className="sr-only">Rated </span>
      {value.toFixed(1)}
      <span className="sr-only"> out of 5</span>
    </span>
  )
}

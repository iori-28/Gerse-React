import { Link } from 'react-router-dom'
import { iconButton } from '../lib/styles.js'

/** Header icon with a live count badge. */
export default function CountLink({ to, label, count, Icon }) {
  return (
    <Link to={to} aria-label={`${label}, ${count} ${count === 1 ? 'item' : 'items'}`} className={iconButton}>
      <Icon className="size-5" aria-hidden="true" />
      {count > 0 && (
        <span key={count} className="absolute top-0.5 right-0.5 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-primary px-1 text-xs font-semibold text-canvas">
          {count}
        </span>
      )}
    </Link>
  )
}

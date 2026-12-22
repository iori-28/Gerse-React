import { Link } from 'react-router-dom'
import { ghostButton, primaryButton } from '../lib/styles.js'
import { useDocumentTitle } from '../lib/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <div className="flex flex-col items-center py-16 text-center">
      <p className="font-display text-8xl font-bold text-primary">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold">This level does not exist</h1>
      <p className="mt-3 max-w-md text-muted">The page or game you are looking for is not in the store. The link may be old or mistyped.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className={primaryButton}>
          Back to Home
        </Link>
        <Link to="/categories" className={ghostButton}>
          Browse games
        </Link>
      </div>
    </div>
  )
}

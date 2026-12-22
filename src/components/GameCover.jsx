import { useState } from 'react'
import { FALLBACK_COVER } from '../lib/api.js'

/** Decorative: the game title is always written next to it. Shows a neutral cover when the file cannot load. */
export default function GameCover({ game, className = '', loading = 'lazy' }) {
  const [failedUrl, setFailedUrl] = useState(null)
  const url = game.cover_image_url

  return (
    <img
      src={failedUrl === url ? FALLBACK_COVER : url}
      onError={() => setFailedUrl(url)}
      alt=""
      width="800"
      height="450"
      loading={loading}
      className={`aspect-video object-cover ${className}`}
    />
  )
}

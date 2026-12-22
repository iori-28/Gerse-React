import { ExternalLink, Film, X } from 'lucide-react'
import { ghostButton, iconButton } from '../lib/styles.js'
import { getTrailer } from '../lib/trailer.js'
import GameCover from './GameCover.jsx'
import Modal from './Modal.jsx'

export default function TrailerModal({ game, onClose }) {
  const trailer = getTrailer(game.trailer_url)

  return (
    <Modal label={`${game.title} trailer`} onClose={onClose} className="m-auto w-[calc(100%-2rem)] max-w-3xl animate-rise rounded-xl border">
      <div className="flex items-center justify-between gap-4 p-3 pl-5">
        <h2 className="font-display text-lg font-bold">{game.title}</h2>
        <button type="button" onClick={onClose} aria-label="Close trailer" className={iconButton}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      {trailer?.embedUrl ? (
        <iframe
          src={trailer.embedUrl}
          title={`${game.title} trailer`}
          allow="fullscreen; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          className="aspect-video w-full"
        />
      ) : (
        <>
          <GameCover game={game} className="w-full" />
          <div className="flex flex-wrap items-center gap-4 p-5">
            {trailer ? (
              <a href={trailer.linkUrl} target="_blank" rel="noopener noreferrer" className={ghostButton}>
                <ExternalLink className="size-5" aria-hidden="true" />
                Watch on {trailer.host}
              </a>
            ) : (
              <>
                <Film className="size-8 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold">No trailer yet</p>
                  <p className="mt-1 text-slate-300">This is a fictional demo game, so here is its cover art instead.</p>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </Modal>
  )
}

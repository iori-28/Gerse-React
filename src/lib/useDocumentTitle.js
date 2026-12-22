import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | GameVerse` : 'GameVerse | Family-friendly game store'
  }, [title])
}

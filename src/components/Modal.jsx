import { useLayoutEffect, useRef } from 'react'

/** Native <dialog>: the browser traps focus, makes the page behind inert and returns focus on close. */
export default function Modal({ label, onClose, className = '', children }) {
  const ref = useRef(null)

  // Layout effect, because close() has to run while the dialog is still in the page to give focus back.
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className={`border-raised bg-surface text-ink backdrop:bg-black/70 ${className}`}
    >
      {children}
    </dialog>
  )
}

// Button looks shared by buttons and links. Same values as .btn-primary and .btn-ghost on the landing page.
const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:px-5'

// Dark text on cyan: white would only reach 2.4:1.
export const primaryButton = `${button} bg-primary text-canvas hover:bg-cyan-400 active:bg-primary-hover`
export const ghostButton = `${button} border border-slate-500 text-ink hover:border-slate-300 hover:bg-raised`
export const iconButton =
  'relative inline-grid size-11 shrink-0 place-items-center rounded-lg text-slate-200 transition-colors hover:bg-raised hover:text-ink disabled:cursor-not-allowed disabled:opacity-40'

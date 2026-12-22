export default function FilterPill({ isActive, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
        isActive ? 'border-primary bg-primary text-canvas' : 'border-slate-600 bg-surface text-slate-200 hover:border-slate-400 hover:bg-raised'
      }`}
    >
      {children}
    </button>
  )
}

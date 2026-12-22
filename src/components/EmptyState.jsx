export default function EmptyState({ Icon, title, children, action }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-600 px-6 py-14 text-center">
      <Icon className="size-12 text-primary" strokeWidth={1.5} aria-hidden="true" />
      <h2 className="mt-4 font-display text-xl font-bold">{title}</h2>
      <p className="mt-2 mb-6 max-w-md text-muted">{children}</p>
      {action}
    </div>
  )
}

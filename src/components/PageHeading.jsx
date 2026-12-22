/** The ref lets a page move focus here after the focused row was removed. */
export default function PageHeading({ ref, title, children }) {
  return (
    <div className="mb-6">
      <h1 ref={ref} tabIndex={-1} className="font-display text-3xl font-bold tracking-tight outline-hidden sm:text-4xl">
        {title}
      </h1>
      <p className="mt-2 text-muted">{children}</p>
    </div>
  )
}

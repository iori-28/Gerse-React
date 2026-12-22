/** Titled list of games. `children` is a function that renders one game. */
export default function LibrarySection({ title, games, children }) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 font-display text-2xl font-bold">
        {title} <span className="text-muted">({games.length})</span>
      </h2>
      <ul className="grid gap-4 xl:grid-cols-2">
        {games.map((game) => (
          <li key={game.id}>{children(game)}</li>
        ))}
      </ul>
    </section>
  )
}

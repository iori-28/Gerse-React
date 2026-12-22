export default function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border border-raised bg-surface">
      <div className="aspect-video bg-raised" />
      <div className="space-y-4 p-4">
        <div className="h-5 w-1/2 rounded-full bg-raised" />
        <div className="h-5 w-4/5 rounded bg-raised" />
        <div className="h-6 w-2/5 rounded bg-raised" />
      </div>
    </div>
  )
}

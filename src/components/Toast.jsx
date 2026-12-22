import { Check } from 'lucide-react'
import { useStore } from '../context/useStore.js'

export default function Toast() {
  const { notice } = useStore()

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-40 flex justify-center">
      {notice && (
        <p key={notice.id} className="flex animate-rise items-center gap-2 rounded-lg border border-primary/50 bg-raised px-4 py-3 text-sm font-medium shadow-xl shadow-black/40">
          <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {notice.text}
        </p>
      )}
    </div>
  )
}

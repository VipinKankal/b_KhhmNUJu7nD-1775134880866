"use client"

interface FreeShippingProgressProps {
  total: number
  threshold?: number
}

export function FreeShippingProgress({ total, threshold = 100 }: FreeShippingProgressProps) {
  const progress = Math.min(100, (total / threshold) * 100)
  const remaining = Math.max(0, threshold - total)
  const unlocked = total >= threshold
  const milestoneA = Math.round((50 / threshold) * 100)
  const milestoneB = 100

  return (
    <div className="rounded-sm border border-black/10 bg-white p-3">
      <p className="text-xs text-neutral-600">
        {unlocked ? "Free shipping unlocked" : `Add $${remaining.toFixed(2)} more for free shipping`}
      </p>
      <div className="relative mt-2 h-1.5 w-full bg-neutral-200">
        <div className="h-full bg-neutral-900 transition-all duration-500" style={{ width: `${progress}%` }} />
        <span
          className={`absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border ${total >= 50 ? "border-neutral-900 bg-neutral-900" : "border-neutral-300 bg-white"}`}
          style={{ left: `calc(${milestoneA}% - 5px)` }}
          aria-hidden
        />
        <span
          className={`absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border ${unlocked ? "border-neutral-900 bg-neutral-900" : "border-neutral-300 bg-white"}`}
          style={{ left: `calc(${milestoneB}% - 5px)` }}
          aria-hidden
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] tracking-[0.08em] text-neutral-500">
        <span>$50 perk</span>
        <span>$100 free shipping</span>
      </div>
    </div>
  )
}

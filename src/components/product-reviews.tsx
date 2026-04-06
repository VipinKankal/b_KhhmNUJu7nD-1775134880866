"use client"

import { useMemo, useState } from "react"
import { Star } from "lucide-react"

const reviews = [
  { name: "Aarohi", note: "Fabric quality feels premium and fit is true to size.", rating: 5, fit: "True to size", helpful: 18, verified: true },
  { name: "Mira", note: "Loved the silhouette. Looks exactly like the photos.", rating: 5, fit: "Relaxed fit", helpful: 11, verified: true },
  { name: "Riya", note: "Great finish and packaging. Will order another color.", rating: 4, fit: "Runs neat", helpful: 7, verified: false },
]

export function ProductReviews() {
  const [fitFilter, setFitFilter] = useState("All")
  const [visibleCount, setVisibleCount] = useState(3)
  const [votes, setVotes] = useState<Record<string, number>>({})

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => fitFilter === "All" || review.fit === fitFilter)
  }, [fitFilter])

  return (
    <section className="border border-black/8 bg-white px-5 py-6 md:px-6 md:py-7">
      <div className="mb-4 grid gap-3 border-b border-black/8 pb-3 md:mb-5 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h3 className="text-[10px] tracking-[0.2em] text-neutral-700 md:text-[11px]">REVIEWS</h3>
          <p className="mt-2 max-w-xl text-[13px] leading-6 text-neutral-600">
            A mix of fit notes, styling impressions, and quality feedback from recent shoppers.
          </p>
        </div>
        <p className="text-[12px] text-neutral-500 md:text-[13px]">4.8 / 5 - 126 ratings</p>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {["All", "True to size", "Relaxed fit", "Runs neat"].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFitFilter(option)}
            className={`border px-3 py-1.5 text-[10px] tracking-[0.16em] ${
              fitFilter === option ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600"
            }`}
          >
            {option.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="grid gap-3.5 md:grid-cols-3">
        {filteredReviews.slice(0, visibleCount).map((review) => (
          <article key={review.name} className="border border-black/8 bg-[#fbf8f3] p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} className={idx < review.rating ? "fill-neutral-900 text-neutral-900" : "text-neutral-300"} />
                ))}
              </div>
              {review.verified && (
                <span className="border border-black/8 bg-white px-2 py-1 text-[9px] tracking-[0.14em] text-neutral-600">
                  VERIFIED
                </span>
              )}
            </div>
            <p className="mb-2 text-[10px] tracking-[0.14em] text-neutral-500">{review.fit.toUpperCase()}</p>
            <p className="text-[13px] leading-6 text-neutral-700">{review.note}</p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-[10px] tracking-[0.2em] text-neutral-500">{review.name.toUpperCase()}</p>
              <button
                type="button"
                onClick={() => setVotes((prev) => ({ ...prev, [review.name]: (prev[review.name] ?? review.helpful) + 1 }))}
                className="text-[10px] tracking-[0.14em] text-[#aa655c] underline underline-offset-4"
              >
                HELPFUL {votes[review.name] ?? review.helpful}
              </button>
            </div>
          </article>
        ))}
      </div>
      {visibleCount < filteredReviews.length && (
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => count + 3)}
            className="border border-black/8 bg-white px-4 py-2 text-[10px] tracking-[0.16em] text-neutral-700"
          >
            LOAD MORE REVIEWS
          </button>
        </div>
      )}
    </section>
  )
}

"use client"

import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "sonner"

const returns = [
  {
    id: "RT-2026-009",
    orderId: "DR-2026-041",
    item: "Seren Tee (3colors)",
    status: "Approved",
    date: "April 6, 2026",
    refund: "$39.00",
  },
  {
    id: "RT-2026-004",
    orderId: "DR-2026-018",
    item: "Cotton Polo Shirt",
    status: "Under Review",
    date: "April 2, 2026",
    refund: "$24.00",
  },
]

export function ReturnsHistoryPage() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<"All" | "Approved" | "Under Review">("All")

  const filteredReturns = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return returns.filter((entry) => {
      const matchesStatus = status === "All" || entry.status === status
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${entry.id} ${entry.orderId} ${entry.item}`.toLowerCase().includes(normalizedQuery)
      return matchesStatus && matchesQuery
    })
  }, [query, status])

  const downloadCreditNote = (entry: (typeof returns)[number]) => {
    const content = [
      "DEAREST RETURNS CREDIT NOTE",
      `Return ID: ${entry.id}`,
      `Order ID: ${entry.orderId}`,
      `Item: ${entry.item}`,
      `Status: ${entry.status}`,
      `Requested: ${entry.date}`,
      `Refund: ${entry.refund}`,
      "",
      "This is a mock return credit note for storefront UX simulation.",
    ].join("\n")

    try {
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
      const url = window.URL.createObjectURL(blob)
      const anchor = document.createElement("a")
      anchor.href = url
      anchor.download = `${entry.id}-credit-note.txt`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      window.URL.revokeObjectURL(url)
      toast.success("Invoice downloaded")
    } catch {
      toast.error("Unable to download invoice")
    }
  }

  return (
    <div className="bg-[#fbf8f3] px-4 py-8 md:px-8 md:py-12 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Link to="/account" className="text-[11px] tracking-[0.18em] text-neutral-500 underline underline-offset-4">
          BACK TO ACCOUNT
        </Link>

        <div className="mt-6 border border-black/8 bg-white p-5 md:p-6">
          <p className="text-[10px] tracking-[0.2em] text-neutral-500">RETURNS HISTORY</p>
          <h1 className="mt-2 font-serif text-[2rem] tracking-[-0.03em] text-neutral-900 md:text-[2.35rem]">
            Track your return requests.
          </h1>

          <div className="mt-5 grid gap-3 border border-black/8 bg-[#fcf7f0] p-4 md:grid-cols-[1fr_auto]">
            <label className="block">
              <span className="mb-2 block text-[10px] tracking-[0.16em] text-neutral-500">SEARCH</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by return id, order id, or item"
                className="h-11 w-full border border-black/10 bg-white px-3 text-[13px] text-neutral-800 focus:border-neutral-900 focus:outline-none"
                aria-label="Search returns"
              />
            </label>
            <div>
              <p className="mb-2 text-[10px] tracking-[0.16em] text-neutral-500">STATUS</p>
              <div className="flex flex-wrap gap-2">
                {(["All", "Approved", "Under Review"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setStatus(option)}
                    className={`border px-3 py-2 text-[10px] tracking-[0.14em] ${
                      status === option ? "border-neutral-900 bg-neutral-900 text-white" : "border-black/8 bg-white text-neutral-700"
                    }`}
                  >
                    {option.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredReturns.length > 0 ? (
            <div className="mt-6 space-y-3">
              {filteredReturns.map((entry) => (
                <article key={entry.id} className="grid gap-3 border border-black/8 bg-[#fcf7f0] p-4 md:grid-cols-[1fr_auto_auto] md:items-center">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-neutral-500">{entry.id}</p>
                    <p className="mt-2 text-[13px] text-neutral-900">{entry.item}</p>
                    <p className="mt-1 text-[11px] text-neutral-500">Order: {entry.orderId}</p>
                    <p className="mt-1 text-[11px] text-neutral-500">Requested: {entry.date}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p
                      className={`inline-block border px-2 py-1 text-[10px] tracking-[0.14em] ${
                        entry.status === "Approved"
                          ? "border-[#98b79f] bg-[#edf7ef] text-[#35653f]"
                          : "border-[#c8b79a] bg-[#f9f2e7] text-[#7c5b2f]"
                      }`}
                    >
                      {entry.status.toUpperCase()}
                    </p>
                    <p className="mt-2 text-[12px] text-neutral-700">Refund: {entry.refund}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    <button
                      type="button"
                      onClick={() => downloadCreditNote(entry)}
                      className="border border-black/8 bg-white px-3 py-2 text-[10px] tracking-[0.14em] text-neutral-700"
                    >
                      DOWNLOAD INVOICE
                    </button>
                    <Link
                      to={`/account/orders/${entry.orderId}`}
                      className="border border-black/8 bg-white px-3 py-2 text-[10px] tracking-[0.14em] text-neutral-700"
                    >
                      TRACK ORDER
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 border border-black/8 bg-white px-6 py-12 text-center">
              <p className="text-[12px] tracking-[0.16em] text-neutral-500">NO RETURNS FOUND</p>
              <p className="mt-2 text-sm text-neutral-600">Try changing search or status filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

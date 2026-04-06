"use client"

import { useEffect, useMemo, useState } from "react"
import { getProductById } from "data/products"
import type { Product } from "data/products"
import { Link } from "react-router-dom"

export function RecentlyViewedStrip() {
  const [ids, setIds] = useState<string[]>([])

  useEffect(() => {
    const raw = localStorage.getItem("recently_viewed_ids")
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as string[]
      setIds(parsed.slice(0, 4))
    } catch {
      setIds([])
    }
  }, [])

  const products = useMemo<Product[]>(
    () => ids.map((id) => getProductById(id)).filter((p): p is Product => Boolean(p)),
    [ids],
  )

  if (products.length === 0) return null

  return (
    <section className="pb-10 md:pb-12">
      <div className="w-full">
        <div className="flex items-end justify-between px-4 mb-4 md:mb-5 md:px-8 lg:px-12">
          <h3 className="text-xl md:text-2xl font-serif">Recently Viewed</h3>
          <Link to="/new-arrivals" className="text-[11px] tracking-[0.24em] text-neutral-600">
            VIEW ALL
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 px-4 md:grid-cols-4 md:gap-4 md:px-8 lg:px-12">
          {products.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="border border-neutral-200 bg-white">
              <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover object-top" loading="lazy" />
              </div>
              <div className="p-3">
                <h4 className="text-[12px] leading-5 line-clamp-1">{product.name}</h4>
                <p className="mt-1 text-[11px] tracking-[0.12em] text-neutral-600">${product.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

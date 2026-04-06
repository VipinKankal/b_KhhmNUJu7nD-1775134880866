"use client"

import { useEffect, useMemo, useState } from "react"
import { getProductById } from "data/products"
import type { Product } from "data/products"
import { ProductCard } from "components/product-card"

interface RecentlyViewedProps {
  currentProductId: string
}

export function RecentlyViewed({ currentProductId }: RecentlyViewedProps) {
  const [ids, setIds] = useState<string[]>([])

  useEffect(() => {
    const raw = localStorage.getItem("recently_viewed_ids")
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as string[]
      setIds(parsed.filter((id) => id !== currentProductId))
    } catch {
      setIds([])
    }
  }, [currentProductId])

  const products = useMemo<Product[]>(
    () => ids.map((id) => getProductById(id)).filter((p): p is Product => Boolean(p)).slice(0, 4),
    [ids],
  )

  if (products.length === 0) return null

  return (
    <section className="mt-12 border-t border-black/8 pt-8 md:mt-14 md:pt-10">
      <div className="mb-4 flex items-center justify-between border-b border-black/8 pb-2.5 md:mb-5 md:pb-3">
        <h3 className="text-[10px] tracking-[0.2em] text-neutral-700 md:text-[11px]">RECENTLY VIEWED</h3>
        <span className="text-[10px] tracking-[0.14em] text-neutral-500">{products.length} ITEMS</span>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            originalPrice={product.originalPrice}
            image={product.image}
            isBest={product.isBest}
            isNew={product.isNew}
            isSale={product.isSale}
          />
        ))}
      </div>
    </section>
  )
}

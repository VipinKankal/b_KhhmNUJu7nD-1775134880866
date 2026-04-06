"use client"

import { products } from "data/products"
import type { Product } from "data/products"
import { ProductCard } from "components/product-card"

interface RecommendedProductsProps {
  product: Product
}

export function RecommendedProducts({ product }: RecommendedProductsProps) {
  const items = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4)

  if (items.length === 0) return null

  return (
    <section className="mt-12 border-t border-black/8 pt-8 md:mt-14 md:pt-10">
      <div className="mb-4 flex items-center justify-between border-b border-black/8 pb-2.5 md:mb-5 md:pb-3">
        <h3 className="text-[10px] tracking-[0.2em] text-neutral-700 md:text-[11px]">YOU MAY ALSO LIKE</h3>
        <span className="text-[10px] tracking-[0.14em] text-neutral-500">{items.length} ITEMS</span>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {items.map((item) => (
          <ProductCard
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            originalPrice={item.originalPrice}
            image={item.image}
            isBest={item.isBest}
            isNew={item.isNew}
            isSale={item.isSale}
          />
        ))}
      </div>
    </section>
  )
}

"use client"

import { Link } from "react-router-dom"
import { ProductCard } from "./product-card"
import { products as allProducts } from "data/products"

const newArrivals = allProducts.filter((p) => p.isNew).slice(0, 8)

export function NewArrivals() {
  return (
    <section className="px-4 py-14 md:px-8 md:py-16 lg:px-12">
      <div className="mb-8">
        <p className="text-[10px] tracking-[0.2em] text-neutral-500">NEW ARRIVALS</p>
        <h2 className="mt-2 text-[1.6rem] font-serif text-neutral-900 md:text-[2rem]">
          New Arrivals
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
        {newArrivals.slice(0, 4).map((product) => (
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

      <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
        {newArrivals.slice(4, 8).map((product) => (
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

      <div className="mt-10 text-center">
        <Link
          to="/new-arrivals"
          className="inline-block border border-neutral-900 px-9 py-2.5 text-[10px] tracking-[0.18em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
        >
          VIEW MORE
        </Link>
      </div>
    </section>
  )
}

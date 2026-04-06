"use client"

import { Link } from "react-router-dom"
import { ProductCard } from "./product-card"
import { products as allProducts } from "data/products"

const saleProducts = allProducts.filter((p) => p.isSale)
const bestProducts = saleProducts.length > 0 ? saleProducts : allProducts.filter((p) => p.isBest).slice(0, 8)

export function BestSection() {
  return (
    <section className="bg-neutral-50 px-4 py-14 md:px-8 md:py-16 lg:px-12">
      <div className="mb-8 text-center">
        <p className="text-[10px] tracking-[0.2em] text-neutral-500">
          {saleProducts.length > 0 ? "LIMITED OFFERS" : "BEST SELLERS"}
        </p>
        <h2 className="mt-2 font-serif text-[1.6rem] text-neutral-900 md:text-[2rem]">
          {saleProducts.length > 0 ? "Sale Items" : "Best Sellers"}
        </h2>
        <p className="mt-2 text-[13px] text-neutral-500">
          {saleProducts.length > 0 ? "Limited time offers - Don&apos;t miss out" : "Our most popular items"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
        {bestProducts.slice(0, 4).map((product) => (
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

      {bestProducts.length > 4 && (
        <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {bestProducts.slice(4, 8).map((product) => (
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
      )}

      <div className="mt-10 text-center">
        <Link
          to="/sale"
          className="inline-block border border-neutral-900 px-9 py-2.5 text-[10px] tracking-[0.18em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
        >
          {saleProducts.length > 0 ? "VIEW ALL SALE" : "VIEW ALL"}
        </Link>
      </div>
    </section>
  )
}

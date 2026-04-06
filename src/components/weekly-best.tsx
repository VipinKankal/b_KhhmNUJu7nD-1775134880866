import { Link } from "react-router-dom"
import { ProductCard } from "./product-card"
import { products as allProducts } from "data/products"

export function WeeklyBest() {
  const filteredProducts = allProducts
    .filter((p) => p.category === "women" && p.isBest)
    .slice(0, 8)

  return (
    <section className="py-14 md:py-16">
      <div className="mb-8 text-center">
        <p className="text-[10px] tracking-[0.2em] text-neutral-500">WEEKLY FEATURED</p>
        <h2 className="mt-2 text-[1.6rem] font-serif text-neutral-900 md:text-[2rem]">
          <span className="underline underline-offset-8 decoration-1">WEEKLY</span> BEST
        </h2>
      </div>

      <div className="bg-[#f9f7f4] px-4 py-8 md:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {filteredProducts.slice(0, 4).map((product) => (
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
              size="sm"
            />
          ))}
        </div>

        {filteredProducts.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
            {filteredProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={`${product.id}-repeat`}
                id={product.id}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.image}
                isBest={product.isBest}
                isNew={product.isNew}
                isSale={product.isSale}
                size="sm"
              />
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            to="/women"
            className="inline-block border border-neutral-900 px-9 py-2.5 text-[10px] tracking-[0.18em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            VIEW ALL WOMEN
          </Link>
        </div>
      </div>
    </section>
  )
}

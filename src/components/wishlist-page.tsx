"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import { products } from "data/products"
import { ProductCard } from "components/product-card"
import { useCart } from "context/cart-context"

const folders = ["All Saved", "Summer Mood", "Work Looks", "Weekend Soft"]

export function WishlistPage() {
  const saved = products.slice(0, 8)
  const { addItem } = useCart()
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]))
  }

  const moveSelectedToCart = () => {
    const selectedProducts = saved.filter((product) => selectedIds.includes(product.id))
    if (selectedProducts.length === 0) {
      toast.error("Select saved items first")
      return
    }

    selectedProducts.forEach((product) => {
      addItem({
        id: `${product.id}-${product.sizes[0] ?? "ONE"}-${product.colors[0]?.name ?? "Default"}`,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        size: product.sizes[0],
        color: product.colors[0]?.name,
      })
    })
    toast.success("Selected styles moved to bag")
    setSelectedIds([])
  }

  const shareWishlist = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : ""
    try {
      await navigator.clipboard.writeText(shareUrl)
      toast.success("Wishlist link copied")
    } catch {
      toast.error("Unable to copy wishlist link")
    }
  }

  return (
    <div className="bg-[#fbf8f3] px-4 py-6 md:px-8 md:py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 border-b border-black/8 pb-5 md:mb-8 md:pb-6">
          <p className="type-overline">SAVED EDIT</p>
          <h1 className="type-display mt-2.5 md:mt-3">
            Your wishlist collections.
          </h1>
          <p className="type-body mt-3 max-w-2xl">
            Curate looks into themed folders and move your favorites to cart when ready.
          </p>
        </div>

        <div className="mb-7 flex flex-wrap gap-2 border-b border-black/8 pb-5">
          {folders.map((folder, index) => (
            <button
              key={folder}
              type="button"
              className={`border px-4 py-2 text-[11px] tracking-[0.16em] ${
                index === 0
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-black/10 bg-white text-neutral-700"
              }`}
            >
              {folder.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="mb-7 grid gap-3 md:mb-8 md:gap-4 md:grid-cols-3">
          <article className="border border-black/8 bg-white p-4">
            <p className="text-[11px] tracking-[0.22em] text-neutral-500">TOTAL SAVED</p>
            <p className="mt-2 font-serif text-3xl text-neutral-900">{saved.length}</p>
          </article>
          <article className="border border-black/8 bg-white p-4">
            <p className="text-[11px] tracking-[0.22em] text-neutral-500">READY TO BUY</p>
            <p className="mt-2 font-serif text-3xl text-neutral-900">4</p>
          </article>
          <article className="border border-black/8 bg-white p-4">
            <p className="text-[11px] tracking-[0.22em] text-neutral-500">COLLECTIONS</p>
            <p className="mt-2 font-serif text-3xl text-neutral-900">{folders.length}</p>
          </article>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-black/8 bg-white p-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedIds(saved.map((product) => product.id))}
              className="border border-black/8 px-3 py-2 text-[10px] tracking-[0.16em] text-neutral-700"
            >
              SELECT ALL
            </button>
            <button
              type="button"
              onClick={moveSelectedToCart}
              className="border border-neutral-900 bg-neutral-900 px-3 py-2 text-[10px] tracking-[0.16em] text-white"
            >
              MOVE TO BAG
            </button>
            <p className="text-[11px] text-neutral-500">{selectedIds.length} selected</p>
          </div>
          <button
            type="button"
            onClick={shareWishlist}
            className="text-[10px] tracking-[0.16em] text-[#aa655c] underline underline-offset-4"
          >
            SHARE LIST
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {saved.map((product) => (
            <div key={product.id} className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] tracking-[0.16em] text-neutral-500">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(product.id)}
                  onChange={() => toggleSelect(product.id)}
                  className="h-4 w-4 border-black/20"
                />
                SELECT
              </label>
              <ProductCard
                id={product.id}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.image}
                isBest={product.isBest}
                isNew={product.isNew}
                isSale={product.isSale}
              />
            </div>
          ))}
        </div>

        <div className="mt-9 border-t border-black/8 pt-6 text-center">
          <Link to="/new-arrivals" className="text-[11px] tracking-[0.2em] text-neutral-700 underline underline-offset-4">
            DISCOVER MORE STYLES
          </Link>
        </div>
      </div>
    </div>
  )
}

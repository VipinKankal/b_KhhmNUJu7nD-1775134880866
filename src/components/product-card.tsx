"use client"

import { Heart } from "lucide-react"
import { Link } from "react-router-dom"
import { useState } from "react"
import { toast } from "sonner"
import { useCart } from "context/cart-context"
import { getProductById } from "data/products"
import { QuickViewDialog } from "components/quick-view-dialog"

interface ProductCardProps {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  isBest?: boolean
  isNew?: boolean
  isSale?: boolean
  size?: "sm" | "md"
}

export function ProductCard({ id, name, price, originalPrice, image, isBest, isNew, isSale, size = "md" }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const { addItem } = useCart()
  const product = getProductById(id)

  const secondaryImage = product?.images[1]
  const colorSwatches = product?.colors.slice(0, 4) ?? []
  const isCompact = size === "sm"
  const primaryBadge = isSale ? "SALE EDIT" : isNew ? "JUST IN" : isBest ? "BEST PICK" : undefined

  // Keep props marked as used while card body stays minimal by design.
  void price
  void originalPrice

  const handleQuickAdd = () => {
    if (!product) return

    const resolvedSize = product.sizes[0]
    if (!resolvedSize) {
      toast.error("Size unavailable")
      return
    }

    addItem({
      id: `${product.id}-${resolvedSize}-${product.colors[0]?.name || "Default"}`,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      size: resolvedSize,
      color: product.colors[0]?.name,
    })
    toast.success("Added to bag")
  }

  return (
    <div className="group transition-transform duration-300 active:scale-[0.98]">
      <Link to={`/product/${id}`} className="block transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="relative aspect-[3/4] overflow-hidden border border-neutral-200 bg-neutral-100 card-shadow rounded-lg">
          <img
            src={image}
            alt={name}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ${
              secondaryImage ? "group-hover:opacity-0 group-hover:scale-110" : "group-hover:scale-[1.05]"
            }`}
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
            />
          )}

          {primaryBadge ? (
            <div className="absolute left-3 top-3 z-[2]">
              <span className={`inline-flex items-center px-3 py-1.5 text-[10px] font-bold tracking-[0.1em] text-white backdrop-blur-sm rounded-lg ${
                isSale ? "bg-red-600" : isNew ? "bg-blue-600" : "bg-neutral-900"
              }`}>
                {primaryBadge}
              </span>
            </div>
          ) : null}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              setIsWishlisted((value) => !value)
            }}
            className="absolute right-3 top-3 z-[2] border border-neutral-200 bg-white/95 p-2 rounded-full opacity-100 transition-all hover:bg-white hover:shadow-md md:opacity-0 md:transition-opacity md:group-hover:opacity-100"
          >
            <Heart size={18} className={isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-700"} />
          </button>
        </div>
      </Link>

      <div className={`mt-3 bg-white pb-3.5 md:mt-4 ${isCompact ? "pb-3" : ""}`}>
        <h3 className={`line-clamp-2 font-semibold text-neutral-900 ${isCompact ? "text-[13px] leading-5" : "text-[14px] leading-6 md:text-[15px] md:leading-6"}`}>
          {name}
        </h3>

        {colorSwatches.length > 0 && (
          <div className={`mt-2.5 flex items-center gap-2 ${isCompact ? "mt-2" : ""}`}>
            {colorSwatches.map((color) => (
              <span
                key={color.name}
                className={`${isCompact ? "h-3.5 w-3.5" : "h-4 w-4"} border border-neutral-300 rounded-full shadow-sm`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}

        <div className={`mt-3 flex flex-wrap items-center gap-2 ${isCompact ? "mt-2.5" : ""}`}>
          {product ? (
            <button
              type="button"
              onClick={() => setQuickViewOpen(true)}
              className={`font-semibold text-neutral-600 transition-colors hover:text-neutral-900 ${isCompact ? "text-[11px]" : "text-[12px]"}`}
            >
              QUICK VIEW
            </button>
          ) : null}
          {product ? (
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`rounded-lg border border-neutral-300 bg-neutral-100 px-3 py-1.5 font-semibold text-neutral-900 transition-colors hover:bg-neutral-200 ${isCompact ? "text-[10px]" : "text-[11px]"}`}
            >
              ADD TO BAG
            </button>
          ) : null}
        </div>
      </div>

      {product ? <QuickViewDialog product={product} open={quickViewOpen} onOpenChange={setQuickViewOpen} /> : null}
    </div>
  )
}

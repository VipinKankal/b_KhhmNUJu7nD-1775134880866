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
    <div className="group transition-transform duration-300 active:scale-[0.99]">
      <Link to={`/product/${id}`} className="block transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="relative aspect-[3/4] overflow-hidden border border-black/8 bg-[#ece7df] shadow-[0_18px_40px_rgba(20,16,11,0.04)]">
          <div className="absolute inset-x-0 top-0 z-[1] h-20 bg-gradient-to-b from-black/10 via-transparent to-transparent" />
          <img
            src={image}
            alt={name}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ${
              secondaryImage ? "group-hover:opacity-0 group-hover:scale-[1.01]" : "group-hover:scale-[1.03]"
            }`}
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.03]"
            />
          )}

          {primaryBadge ? (
            <div className="absolute left-2.5 top-2.5 z-[2]">
              <span className="inline-flex items-center border border-white/20 bg-[rgba(20,18,15,0.72)] px-2.5 py-1 text-[8px] tracking-[0.18em] text-white backdrop-blur-sm md:text-[9px]">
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
            className="absolute right-2.5 top-2.5 z-[2] border border-black/8 bg-white/88 p-1.5 opacity-100 transition-colors hover:bg-white md:opacity-0 md:transition-opacity md:group-hover:opacity-100"
          >
            <Heart size={16} className={isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-600"} />
          </button>
        </div>
      </Link>

      <div className={`mt-2 border-b border-black/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(251,248,243,0.92))] pb-3.5 md:mt-3 ${isCompact ? "pb-3" : ""}`}>
        <h3 className={`line-clamp-2 text-neutral-800 ${isCompact ? "text-[12px] leading-5" : "text-[13px] leading-5.5 md:text-[14px] md:leading-6"}`}>
          {name}
        </h3>

        {colorSwatches.length > 0 && (
          <div className={`mt-2 flex items-center gap-1.5 ${isCompact ? "mt-1.5" : ""}`}>
            {colorSwatches.map((color) => (
              <span
                key={color.name}
                className={`${isCompact ? "h-3 w-3" : "h-3.5 w-3.5"} border border-black/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)]`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}

        <div className={`mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 ${isCompact ? "mt-2" : ""}`}>
          {product ? (
            <button
              type="button"
              onClick={() => setQuickViewOpen(true)}
              className={`tracking-[0.2em] text-neutral-500 underline underline-offset-4 transition-colors hover:text-neutral-900 ${isCompact ? "text-[9px]" : "text-[10px]"}`}
            >
              QUICK VIEW
            </button>
          ) : null}
          {product ? (
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`rounded-full border border-[#d9c1b4] bg-[#fff8f1] px-3 py-1.5 tracking-[0.16em] text-[#aa655c] transition-colors hover:border-[#aa655c] hover:bg-[#fff3e8] ${isCompact ? "text-[8px]" : "text-[9px]"}`}
            >
              QUICK ADD
            </button>
          ) : null}
        </div>
      </div>

      {product ? <QuickViewDialog product={product} open={quickViewOpen} onOpenChange={setQuickViewOpen} /> : null}
    </div>
  )
}

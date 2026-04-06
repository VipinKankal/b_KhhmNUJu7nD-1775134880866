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
  const rating = 4.8
  const reviewCount = 120 + (id.charCodeAt(0) % 9) * 12
  const isCompact = size === "sm"
  const subcategory = product?.subcategory.replace("-", " ")
  const primaryBadge = isSale ? "SALE EDIT" : isNew ? "JUST IN" : isBest ? "BEST PICK" : subcategory?.toUpperCase()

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

          <div className="absolute inset-x-0 bottom-0 z-[2] translate-y-full bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(255,250,244,0.95)_26%,#fff7ef_100%)] p-3 transition-transform duration-300 group-hover:translate-y-0">
            <div className="flex items-center justify-between gap-3 border border-black/8 bg-white/90 px-3 py-2 backdrop-blur-sm">
              <div>
                <p className="text-[8px] tracking-[0.18em] text-neutral-500">QUICK ACTION</p>
                <p className="mt-1 text-[11px] text-neutral-700">Preview details or add your default size.</p>
              </div>
              <span className="text-[9px] tracking-[0.18em] text-[#aa655c]">FAST</span>
            </div>
          </div>
        </div>
      </Link>

      <div className={`mt-2 border-b border-black/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(251,248,243,0.92))] pb-3.5 md:mt-3 ${isCompact ? "pb-3" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {subcategory ? (
              <p className={`mb-1 text-neutral-500 ${isCompact ? "text-[8px] tracking-[0.16em]" : "text-[9px] tracking-[0.18em]"}`}>
                {subcategory.toUpperCase()}
              </p>
            ) : null}
            <h3 className={`line-clamp-2 text-neutral-800 ${isCompact ? "text-[12px] leading-5" : "text-[13px] leading-5.5 md:text-[14px] md:leading-6"}`}>
              {name}
            </h3>
          </div>
          {isBest && (
            <span className={`mt-0.5 inline-block whitespace-nowrap tracking-[0.2em] text-[#aa655c] ${isCompact ? "text-[7px]" : "text-[8px] md:text-[9px]"}`}>
              BEST
            </span>
          )}
        </div>

        <div className="mt-1.5 flex items-center gap-2">
          <p className={`font-medium tracking-[0.14em] text-neutral-800 ${isCompact ? "text-[10px]" : "text-[11px] md:text-[12px]"}`}>
            ${price.toFixed(2)}
          </p>
          {originalPrice ? (
            <>
              <p className={`text-[10px] tracking-[0.06em] text-neutral-400 line-through md:text-[11px] ${isCompact ? "text-[9px]" : ""}`}>
                ${originalPrice.toFixed(2)}
              </p>
              <span className="text-[9px] tracking-[0.16em] text-[#aa655c]">SAVE ${(originalPrice - price).toFixed(2)}</span>
            </>
          ) : (
            <p className={`text-neutral-500 ${isCompact ? "text-[9px]" : "text-[10px] tracking-[0.12em]"}`}>
              Everyday wardrobe staple
            </p>
          )}
        </div>

        <div className={`mt-1.5 flex items-center gap-2 tracking-[0.12em] text-neutral-500 ${isCompact ? "text-[9px]" : "text-[10px]"}`}>
          <div className="flex items-center gap-1 text-[#a25d54]">
            {Array.from({ length: 5 }).map((_, index) => (
              <span key={index} className={index < Math.round(rating) ? "text-[#a25d54]" : "text-neutral-300"}>★</span>
            ))}
          </div>
          <span>{rating.toFixed(1)}</span>
          <span className="text-neutral-300">•</span>
          <span>{reviewCount} REVIEWS</span>
        </div>

        {colorSwatches.length > 0 && (
          <div className={`mt-2 flex items-center justify-between gap-3 ${isCompact ? "mt-1.5" : ""}`}>
            <div className="flex items-center gap-1.5">
              {colorSwatches.map((color) => (
                <span
                  key={color.name}
                  className={`${isCompact ? "h-3 w-3" : "h-3.5 w-3.5"} border border-black/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)]`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
            <span className={`text-neutral-500 ${isCompact ? "text-[8px]" : "text-[9px] tracking-[0.14em]"}`}>
              {product?.sizes.length ?? 0} SIZES
            </span>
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

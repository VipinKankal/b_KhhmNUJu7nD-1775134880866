"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, Minus, Plus, Share2, ChevronLeft, ChevronRight, X, Expand, Search } from "lucide-react"
import type { Product } from "data/products"
import { useCart } from "context/cart-context"
import { toast } from "sonner"
import { RecommendedProducts } from "components/recommended-products"
import { RecentlyViewed } from "components/recently-viewed"
import { ProductReviews } from "components/product-reviews"

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const [reviewForm, setReviewForm] = useState({
    name: "",
    title: "",
    body: "",
  })

  const { addItem } = useCart()
  const lowStock = product.sizes.length <= 3
  const estimatedDelivery = quantity > 2 ? "2-4 business days" : "4-7 business days"
  const canAddToCart = Boolean(selectedSize)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const raw = localStorage.getItem("recently_viewed_ids")
      const existing = raw ? (JSON.parse(raw) as string[]) : []
      const next = [product.id, ...existing.filter((id) => id !== product.id)].slice(0, 10)
      localStorage.setItem("recently_viewed_ids", JSON.stringify(next))
    }
  }, [product.id])

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size")
      return
    }

    addItem({
      id: `${product.id}-${selectedSize}-${selectedColor.name}`,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size: selectedSize,
      color: selectedColor.name,
    })

    toast.success("Added to bag")
  }

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: `Check out ${product.name} on Dearest`,
      url: typeof window !== "undefined" ? window.location.href : "",
    }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
        toast.success("Shared")
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url)
        toast.success("Product link copied")
      }
    } catch {
      toast.error("Unable to share right now")
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length)
    setZoomed(false)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
    setZoomed(false)
  }

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const delta = event.changedTouches[0]?.clientX - touchStartX.current
    if (Math.abs(delta) > 40) {
      if (delta < 0) nextImage()
      else prevImage()
    }
    touchStartX.current = null
  }

  const handleReviewSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!reviewForm.name || !reviewForm.title || !reviewForm.body) {
      toast.error("Please complete all review fields")
      return
    }
    toast.success("Review submitted")
    setReviewForm({ name: "", title: "", body: "" })
  }

  return (
    <div className="bg-[linear-gradient(180deg,#f8f4ee_0%,#f3eee6_100%)] px-4 py-6 text-neutral-900 md:px-8 md:py-12 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <section className="grid grid-cols-1 gap-7 md:gap-10 lg:grid-cols-[minmax(0,1.14fr)_400px] lg:gap-10 xl:grid-cols-[minmax(0,1.14fr)_460px] xl:gap-14">
          <div>
            <div
              className="relative overflow-hidden border border-black/6 bg-[#ece7df] shadow-[0_18px_50px_rgba(17,15,12,0.04)]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="aspect-[4/5] w-full object-cover object-top md:aspect-[5/6]"
              />

              <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                {product.isSale && (
                  <span className="border border-[#d8b3a7] bg-[rgba(248,236,231,0.82)] px-2.5 py-1 text-[9px] tracking-[0.18em] text-[#a76551]">
                    SALE
                  </span>
                )}
                {product.isNew && (
                  <span className="border border-black/10 bg-[rgba(255,255,255,0.72)] px-2.5 py-1 text-[9px] tracking-[0.18em] text-neutral-700">
                    NEW
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(true)
                  setZoomed(false)
                }}
                className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(255,255,255,0.88)] text-neutral-700 transition hover:bg-white"
              >
                <Expand size={18} />
              </button>

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(255,255,255,0.86)] text-neutral-700 transition hover:bg-white"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(255,255,255,0.86)] text-neutral-700 transition hover:bg-white"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCurrentImageIndex(idx)
                      setZoomed(false)
                    }}
                    className={`w-[84px] flex-shrink-0 overflow-hidden border p-1 transition ${
                      currentImageIndex === idx ? "border-neutral-900 bg-white shadow-[0_8px_24px_rgba(17,15,12,0.06)]" : "border-black/10 bg-white/70 hover:border-neutral-500"
                    }`}
                  >
                    <img src={img} alt="" className="aspect-[4/5] w-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-[112px] lg:self-start">
            <div className="border-t border-black/10 pt-8">
              <p className="type-overline text-neutral-500">Korean Boutique Edit</p>
              <h1 className="mt-4 font-serif text-[2.05rem] leading-[0.98] tracking-[-0.05em] text-neutral-900 md:text-[3.25rem]">
                {product.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-end gap-2.5">
                <span className="font-serif text-[1.75rem] tracking-[-0.04em] text-neutral-900 md:text-[2rem]">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="pb-1 text-[1rem] text-neutral-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                {product.isSale && product.originalPrice && (
                  <span className="border border-[#dec2b8] bg-[#f8ece7] px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#af654f]">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </span>
                )}
              </div>

              <p className="mt-6 max-w-sm text-[15px] leading-7 text-neutral-600">
                {product.description}
              </p>

              <div className="mt-7 space-y-2 text-[11px] tracking-[0.16em] text-neutral-500">
                <p>Selected tone: {selectedColor.name}</p>
                <p>Estimated arrival: {estimatedDelivery}</p>
                {lowStock && <p className="text-[#a56049]">Only a few sizes left.</p>}
              </div>
            </div>

            <div className="mt-10 border-t border-black/10 pt-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="type-overline text-neutral-500">Color</p>
                  <p className="mt-2 text-sm text-neutral-900">{selectedColor.name}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-3 border px-3 py-2.5 transition ${
                      selectedColor.name === color.name
                        ? "border-neutral-900 bg-white shadow-[0_8px_20px_rgba(17,15,12,0.05)]"
                        : "border-black/10 bg-[rgba(255,255,255,0.55)] hover:border-neutral-500"
                    }`}
                  >
                    <span
                      className="h-6 w-6 rounded-full border border-black/10"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-[12px] text-neutral-700">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-black/10 pt-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="type-overline text-neutral-500">Size</p>
                  <p className="mt-2 text-sm text-neutral-900">{selectedSize || "Select your fit"}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-[11px] tracking-[0.12em] text-neutral-500 underline underline-offset-4 transition hover:text-neutral-900"
                >
                  Size Guide
                </button>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-11 border text-[13px] transition sm:min-h-12 sm:text-sm ${
                      selectedSize === size
                        ? "border-neutral-900 bg-neutral-900 text-white shadow-[0_10px_24px_rgba(17,15,12,0.14)]"
                        : "border-black/10 bg-white hover:border-neutral-500"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <p className="mt-4 max-w-sm text-[12px] leading-6 text-neutral-500">
                Soft boutique fit with a clean fall. Choose your regular size for the intended silhouette.
              </p>
            </div>

            <div className="mt-10 border-t border-black/10 pt-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="type-overline text-neutral-500">Quantity</p>
                  <div className="mt-4 flex w-fit items-center border border-black/10 bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-11 w-11 items-center justify-center text-neutral-700 transition hover:text-neutral-900"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center text-sm text-neutral-900">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="flex h-11 w-11 items-center justify-center text-neutral-700 transition hover:text-neutral-900"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`flex h-11 w-11 items-center justify-center border transition ${
                      isWishlisted
                        ? "border-red-400 bg-red-50 text-red-500"
                        : "border-black/10 bg-white text-neutral-700 hover:border-neutral-500"
                    }`}
                  >
                    <Heart size={17} className={isWishlisted ? "fill-current" : ""} />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex h-11 w-11 items-center justify-center border border-black/10 bg-white text-neutral-700 transition hover:border-neutral-500"
                  >
                    <Share2 size={17} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!canAddToCart}
                className="mt-7 flex min-h-14 w-full items-center justify-center border border-neutral-900 bg-neutral-900 px-4 text-[11px] tracking-[0.24em] text-white transition hover:bg-[#1b1b1b] disabled:cursor-not-allowed disabled:border-neutral-300 disabled:bg-neutral-300"
              >
                {canAddToCart ? "ADD TO BAG" : "SELECT SIZE"}
              </button>

              <div className="mt-6 grid grid-cols-3 gap-3 text-[11px] leading-5 text-neutral-500">
                <div>
                  <p className="text-[10px] tracking-[0.18em] text-neutral-400">DELIVERY</p>
                  <p className="mt-1 text-neutral-700">{estimatedDelivery}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.18em] text-neutral-400">RETURNS</p>
                  <p className="mt-1 text-neutral-700">30 day return</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.18em] text-neutral-400">PAYMENT</p>
                  <p className="mt-1 text-neutral-700">Secure checkout</p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-black/10 pt-8">
              <details className="border-b border-black/10 py-4" open>
                <summary className="cursor-pointer text-[11px] tracking-[0.18em] text-neutral-700">FIT & DETAILS</summary>
                <p className="mt-3 max-w-md text-[14px] leading-7 text-neutral-600">
                  Relaxed silhouette with a quiet, polished line that works beautifully with denim, skirts, and soft knit layers.
                </p>
              </details>
              <details className="border-b border-black/10 py-4">
                <summary className="cursor-pointer text-[11px] tracking-[0.18em] text-neutral-700">SHIPPING & RETURNS</summary>
                <p className="mt-3 max-w-md text-[14px] leading-7 text-neutral-600">
                  Free shipping on orders over $100. Free returns within 30 days. Packed with care for a crisp boutique arrival.
                </p>
              </details>
              <details className="py-4">
                <summary className="cursor-pointer text-[11px] tracking-[0.18em] text-neutral-700">CATEGORY</summary>
                <p className="mt-3 max-w-md text-[14px] capitalize leading-7 text-neutral-600">
                  {product.category} / {product.subcategory}
                </p>
              </details>
            </div>
          </div>
        </section>

        <div className="mt-8">
          <ProductReviews />
        </div>

        <section className="mt-6 border border-black/8 bg-white px-5 py-6 md:px-6">
          <p className="text-[10px] tracking-[0.2em] text-neutral-500">WRITE A REVIEW</p>
          <h2 className="mt-2 font-serif text-[1.7rem] tracking-[-0.03em] text-neutral-900">Share your styling note</h2>
          <form onSubmit={handleReviewSubmit} className="mt-5 grid gap-3 md:grid-cols-2">
            <input
              type="text"
              placeholder="Your name"
              value={reviewForm.name}
              onChange={(event) => setReviewForm((prev) => ({ ...prev, name: event.target.value }))}
              className="h-12 border border-black/10 bg-[#fbfaf7] px-4 text-[13px] focus:border-neutral-900 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Review title"
              value={reviewForm.title}
              onChange={(event) => setReviewForm((prev) => ({ ...prev, title: event.target.value }))}
              className="h-12 border border-black/10 bg-[#fbfaf7] px-4 text-[13px] focus:border-neutral-900 focus:outline-none"
            />
            <textarea
              placeholder="How did it fit? How did it feel?"
              value={reviewForm.body}
              onChange={(event) => setReviewForm((prev) => ({ ...prev, body: event.target.value }))}
              className="min-h-32 border border-black/10 bg-[#fbfaf7] px-4 py-3 text-[13px] focus:border-neutral-900 focus:outline-none md:col-span-2"
            />
            <button
              type="submit"
              className="w-fit bg-neutral-900 px-6 py-3 text-[10px] tracking-[0.22em] text-white transition hover:bg-neutral-800"
            >
              SUBMIT REVIEW
            </button>
          </form>
        </section>

        <RecommendedProducts product={product} />
        <RecentlyViewed currentProductId={product.id} />

        {lightboxOpen && (
          <div
            className="fixed inset-0 z-[70] bg-[rgba(16,14,12,0.96)] px-4 py-4 md:px-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="mx-auto flex h-full w-full max-w-[1300px] flex-col"
              onClick={(event) => event.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="mb-4 flex items-start justify-between text-white/80">
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-white/65">FULLSCREEN VIEW</p>
                  <p className="mt-2 font-serif text-[2rem] leading-none text-white md:text-[2.8rem]">{product.name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomed((value) => !value)}
                    className="flex h-10 w-10 items-center justify-center border border-white/30 bg-black/30 text-white transition-colors hover:bg-black/45"
                    aria-label="Toggle zoom"
                  >
                    <Search size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    className="flex h-10 w-10 items-center justify-center border border-white/30 bg-black/30 text-white transition-colors hover:bg-black/45"
                    aria-label="Close fullscreen view"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 overflow-hidden bg-[#15110f]">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className={`mx-auto h-full w-full object-contain transition-transform duration-300 ${
                    zoomed ? "scale-[1.4] cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                  onClick={() => setZoomed((value) => !value)}
                />

                {product.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/25 bg-black/35 p-3 text-white transition-colors hover:bg-black/45"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/25 bg-black/35 p-3 text-white transition-colors hover:bg-black/45"
                      aria-label="Next image"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCurrentImageIndex(idx)
                      setZoomed(false)
                    }}
                    className={`h-20 w-14 flex-shrink-0 overflow-hidden border transition-colors ${
                      currentImageIndex === idx ? "border-white" : "border-white/25"
                    }`}
                    aria-label={`Open image ${idx + 1}`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {sizeGuideOpen && (
          <div
            className="fixed inset-0 z-[65] flex items-center justify-center bg-[rgba(17,15,12,0.42)] px-4 backdrop-blur-sm"
            onClick={() => setSizeGuideOpen(false)}
          >
            <div
              className="w-full max-w-2xl border border-black/8 bg-[#fffdfa] p-5 shadow-[0_18px_60px_rgba(18,18,18,0.18)] md:p-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-neutral-500">SIZE GUIDE</p>
                  <h2 className="mt-2 font-serif text-[1.8rem] tracking-[-0.03em] text-neutral-900">Fit and measurements</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  className="flex h-10 w-10 items-center justify-center border border-black/8 bg-white text-neutral-700"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-5 overflow-hidden border border-black/8">
                <div className="grid grid-cols-4 bg-[#f4efe8] text-[10px] tracking-[0.16em] text-neutral-500">
                  <div className="px-3 py-3">SIZE</div>
                  <div className="px-3 py-3">CHEST</div>
                  <div className="px-3 py-3">WAIST</div>
                  <div className="px-3 py-3">LENGTH</div>
                </div>
                {product.sizes.map((size, index) => (
                  <div
                    key={size}
                    className={`grid grid-cols-4 bg-white text-[13px] ${
                      index < product.sizes.length - 1 ? "border-t border-black/8" : ""
                    }`}
                  >
                    <div className="px-3 py-3 text-neutral-900">{size}</div>
                    <div className="px-3 py-3 text-neutral-600">{34 + index * 2}&quot;</div>
                    <div className="px-3 py-3 text-neutral-600">{26 + index * 2}&quot;</div>
                    <div className="px-3 py-3 text-neutral-600">{22 + index}&quot;</div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[13px] leading-6 text-neutral-600">
                This piece is designed for a soft, relaxed boutique silhouette. Stay true to size for a clean fall, or size up once for a more oversized mood.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

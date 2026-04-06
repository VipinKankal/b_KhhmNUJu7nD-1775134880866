"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, Minus, Plus, Share2, ChevronLeft, ChevronRight, X, Expand, Search, Star } from "lucide-react"
import type { Product } from "data/products"
import { useCart } from "context/cart-context"
import { toast } from "sonner"
import { RecommendedProducts } from "components/recommended-products"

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
  const [activeSection, setActiveSection] = useState<"details" | "reviews" | "discussion">("reviews")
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
  const reviewItems = [
    { name: "Alex Dene", note: "Perfect daily blazer fit and clean finishing.", time: "2 days ago" },
    { name: "Dorothy", note: "Fabric feels premium. Looks sharp in person.", time: "4 days ago" },
    { name: "Mitchel", note: "Good true-to-size fit and easy to style.", time: "1 week ago" },
  ]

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
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start md:gap-8 lg:gap-10 xl:gap-10">
          <div className="w-full md:sticky md:top-[112px] md:self-start">
            <div className="grid gap-3 border border-black/8 bg-white p-3 grid-cols-[minmax(0,1fr)_72px]">
              <div className="relative overflow-hidden border border-black/6 bg-[#ece7df]" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
                <img src={product.images[currentImageIndex]} alt={product.name} className="aspect-[4/5] w-full object-cover object-top" />
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(true)
                    setZoomed(false)
                  }}
                  className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-700"
                >
                  <Expand size={16} />
                </button>
              </div>

              {product.images.length > 1 && (
                <div className="flex flex-col gap-2 overflow-visible">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setCurrentImageIndex(idx)
                        setZoomed(false)
                      }}
                      className={`w-full flex-shrink-0 overflow-hidden border p-0.5 ${currentImageIndex === idx ? "border-neutral-900" : "border-black/10"}`}
                    >
                      <img src={img} alt="" className="aspect-[4/5] w-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="w-full lg:max-w-[568px] lg:sticky lg:top-[112px] lg:self-cetear">
            <div className="border border-black/8 bg-white p-4.5 shadow-[0_16px_40px_rgba(17,15,12,0.05)] md:p-5">
              <div className="flex items-center gap-1 text-[#d9aa2b]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={12} className="fill-current" />
                ))}
                <span className="ml-2 text-[11px] tracking-[0.12em] text-neutral-500">128 REVIEWS</span>
              </div>

              <h1 className="mt-2 font-serif text-[1.8rem] leading-tight tracking-[-0.02em] text-neutral-900 md:text-[2.1rem]">{product.name}</h1>
              <div className="mt-4 flex flex-wrap items-end gap-2.5">
                <span className="font-serif text-[1.75rem] tracking-[-0.03em] text-neutral-900">${product.price.toFixed(2)}</span>
                {product.originalPrice && <span className="pb-0.5 text-[0.95rem] text-neutral-400 line-through">${product.originalPrice.toFixed(2)}</span>}
                <span className="border border-black/8 bg-[#fcf7f0] px-2 py-1 text-[9px] tracking-[0.16em] text-neutral-700">
                  {lowStock ? "LIMITED" : "IN STOCK"}
                </span>
              </div>
              <p className="mt-4 max-w-[56ch] text-[14px] leading-6 text-neutral-600">{product.description}</p>

              <div className="mt-5 border-t border-black/8 pt-5">
                <p className="type-overline text-neutral-500">Color</p>
                <p className="mt-2 text-sm text-neutral-900">{selectedColor.name}</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`flex items-center gap-2 border px-3 py-2 text-[11px] ${selectedColor.name === color.name ? "border-neutral-900 bg-white" : "border-black/10 bg-[#faf8f4]"}`}
                    >
                      <span className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: color.hex }} />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-black/8 pt-5">
                <div className="flex items-center justify-between">
                  <p className="type-overline text-neutral-500">Size</p>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="text-[10px] tracking-[0.14em] text-neutral-500 underline underline-offset-4"
                  >
                    SIZE GUIDE
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-1.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-9 border text-[11px] ${selectedSize === size ? "border-neutral-900 bg-neutral-900 text-white" : "border-black/10 bg-white"}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-black/8 pt-5">
                <div className="flex items-center justify-between">
                  <p className="type-overline text-neutral-500">Quantity</p>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className={`flex h-9 w-9 items-center justify-center border ${isWishlisted ? "border-red-300 bg-red-50 text-red-500" : "border-black/10 bg-white text-neutral-700"}`}
                    >
                      <Heart size={15} className={isWishlisted ? "fill-current" : ""} />
                    </button>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="flex h-9 w-9 items-center justify-center border border-black/10 bg-white text-neutral-700"
                    >
                      <Share2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex w-fit items-center border border-black/10 bg-white">
                  <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="flex h-9 w-9 items-center justify-center text-neutral-700">
                    <Minus size={14} />
                  </button>
                  <span className="w-9 text-center text-sm text-neutral-900">{quantity}</span>
                  <button type="button" onClick={() => setQuantity((q) => q + 1)} className="flex h-9 w-9 items-center justify-center text-neutral-700">
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!canAddToCart}
                  className="min-h-11 border border-neutral-900 bg-neutral-900 px-4 text-[10px] tracking-[0.18em] text-white disabled:cursor-not-allowed disabled:border-neutral-300 disabled:bg-neutral-300"
                >
                  BUY IT NOW
                </button>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!canAddToCart}
                  className="min-h-11 border border-black/20 bg-white px-4 text-[10px] tracking-[0.18em] text-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  ADD TO CART
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 text-[11px] text-neutral-600">
                <div className="border border-black/8 bg-[#fcfaf7] px-3 py-2.5">
                  <p className="text-[9px] tracking-[0.16em] text-neutral-500">DELIVERY</p>
                  <p className="mt-1 text-neutral-900">{estimatedDelivery}</p>
                </div>
                <div className="border border-black/8 bg-[#fcfaf7] px-3 py-2.5">
                  <p className="text-[9px] tracking-[0.16em] text-neutral-500">RETURNS</p>
                  <p className="mt-1 text-neutral-900">30 day return</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 border border-black/8 bg-white p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-5 border-b border-black/8 pb-3">
            {(["details", "reviews", "discussion"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSection(tab)}
                className={`border-b pb-1 text-[12px] tracking-[0.08em] ${
                  activeSection === tab ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-800"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          {activeSection === "reviews" ? (
            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
              <div className="space-y-4">
                {reviewItems.map((item) => (
                  <article key={item.name} className="border border-black/8 bg-[#fcfaf7] p-3.5">
                    <p className="text-[12px] text-neutral-900">{item.name}</p>
                    <p className="mt-1 text-[11px] text-neutral-500">{item.time}</p>
                    <p className="mt-2 text-[12px] text-neutral-700">{item.note}</p>
                  </article>
                ))}
              </div>
              <aside className="space-y-3">
                <div className="border border-black/8 bg-[#fcfaf7] p-4 text-center">
                  <p className="font-serif text-[2rem] text-neutral-900">4.8</p>
                  <p className="text-[11px] text-neutral-500">OUT OF 5</p>
                  <div className="mt-2 flex justify-center gap-1 text-[#d9aa2b]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} size={12} className="fill-current" />
                    ))}
                  </div>
                </div>
                <div className="border border-black/8 bg-[#fcfaf7] p-4 text-center">
                  <p className="text-[12px] text-neutral-800">Top brands</p>
                  <p className="mt-1 font-serif text-[1.35rem] text-neutral-900">20% Off</p>
                </div>
              </aside>
            </div>
          ) : (
            <div className="mt-5 border border-black/8 bg-[#fcfaf7] p-4 text-[13px] text-neutral-600">
              {activeSection === "details"
                ? "Soft tailoring, structured shoulder line, and everyday styling comfort."
                : "Discussion space coming soon for member styling threads."}
            </div>
          )}
        </section>

        <section className="mt-8 border border-black/8 bg-[linear-gradient(180deg,#fffdfa,#fbf7f0)] px-5 py-6 md:px-6">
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

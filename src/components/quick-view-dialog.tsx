"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react"
import type { Product } from "data/products"
import { Dialog, DialogContent } from "components/ui/dialog"

interface QuickViewDialogProps {
  product: Product
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function QuickViewDialog({ product, open, onOpenChange }: QuickViewDialogProps) {
  const images = product.images.length > 0 ? product.images : [product.image]
  const [selectedImage, setSelectedImage] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    if (!open) return
    setSelectedImage(0)
    setZoomed(false)
  }, [open, product.id])

  const nextImage = () => {
    setSelectedImage((value) => (value + 1) % images.length)
    setZoomed(false)
  }

  const prevImage = () => {
    setSelectedImage((value) => (value - 1 + images.length) % images.length)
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="fixed inset-0 left-0 top-0 z-[70] h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 gap-0 rounded-none border-0 bg-[rgba(16,14,12,0.96)] p-0 text-white sm:max-w-none"
      >
        <div
          className="mx-auto flex h-full w-full max-w-[1300px] min-h-0 flex-col px-3 py-3 md:px-8 md:py-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="mb-3 flex items-start justify-between gap-3 md:mb-4 md:gap-4">
            <div>
              <p className="text-[10px] tracking-[0.2em] text-white/65">FULLSCREEN VIEW</p>
              <h2 className="mt-1.5 line-clamp-2 pr-1 font-serif text-[1.85rem] leading-none text-white md:mt-2 md:text-[2.8rem]">{product.name}</h2>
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
                onClick={() => onOpenChange(false)}
                className="flex h-10 w-10 items-center justify-center border border-white/30 bg-black/30 text-white transition-colors hover:bg-black/45"
                aria-label="Close quick view"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden bg-[#15110f]">
            <img
              src={images[selectedImage] ?? "/placeholder.svg"}
              alt={product.name}
              className={`mx-auto h-full w-full object-contain transition-transform duration-300 ${
                zoomed ? "scale-[1.4] cursor-zoom-out" : "cursor-zoom-in"
              }`}
              onClick={() => setZoomed((value) => !value)}
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 border border-white/25 bg-black/35 p-2.5 text-white transition-colors hover:bg-black/45 md:left-3 md:p-3"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 border border-white/25 bg-black/35 p-2.5 text-white transition-colors hover:bg-black/45 md:right-3 md:p-3"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          <div className="mt-2 flex gap-2 overflow-x-auto pb-1 md:mt-3">
            {images.map((img, index) => (
              <button
                key={`${product.id}-thumb-${index}`}
                type="button"
                onClick={() => {
                  setSelectedImage(index)
                  setZoomed(false)
                }}
                className={`h-16 w-12 flex-shrink-0 overflow-hidden border md:h-20 md:w-14 ${
                  selectedImage === index ? "border-white" : "border-white/25"
                }`}
                aria-label={`Open image ${index + 1}`}
              >
                <img src={img} alt="" className="h-full w-full object-cover object-top" />
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=1600&h=900&fit=crop",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1600&h=900&fit=crop",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1600&h=900&fit=crop",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isPaused])

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <section
      className="relative h-[320px] w-full overflow-hidden border-b border-black/8 bg-neutral-100 md:h-[460px] lg:h-[560px]"
      aria-label="Editorial hero slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="flex h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        aria-live="polite"
        aria-atomic="true"
      >
        {slides.map((slide) => (
          <div key={slide.id} className="relative min-w-full h-full">
            <img
              src={slide.image}
              alt={`Editorial slide ${slide.id}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <button
        onClick={goToPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 border border-black/8 bg-white/85 p-1.5 text-neutral-700 transition-colors hover:bg-white md:left-4"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} strokeWidth={1.5} />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 border border-black/8 bg-white/85 p-1.5 text-neutral-700 transition-colors hover:bg-white md:right-4"
        aria-label="Next slide"
      >
        <ChevronRight size={20} strokeWidth={1.5} />
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2" aria-label="Slider pagination">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 w-2.5 rounded-full border border-white/60 transition-colors ${currentSlide === index ? "bg-white" : "bg-white/35"}`}
            aria-label={`Go to slide ${index + 1}`}
            aria-pressed={currentSlide === index}
          />
        ))}
      </div>
    </section>
  )
}

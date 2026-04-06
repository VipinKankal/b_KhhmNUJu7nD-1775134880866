import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { HeroSlider } from "components/hero-slider"
import { WeeklyBest } from "components/weekly-best"
import { NewArrivals } from "components/new-arrivals"
import { BestSection } from "components/best-section"

export function ClassicHomeSections() {
  return (
    <section id="classic-view" className="bg-white scroll-mt-20">
      <div className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-[1220px] px-4 py-10 text-center md:px-8 md:py-14 lg:px-12">
          <p className="type-overline">SHOP BY CATEGORY</p>
          <h2 className="mt-3 type-display text-[32px] md:text-[40px]">
            Explore Our Collections
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-7 text-neutral-700 md:text-[15px]">
            Browse our carefully curated selection of timeless fashion pieces. From casual wear to elegant outfits, find everything you need.
          </p>
          <Link
            to="/new-arrivals"
            className="mt-6 inline-flex items-center gap-2 border-b-2 border-neutral-900 pb-1 text-[11px] tracking-[0.1em] font-semibold text-neutral-900 hover:text-neutral-600 transition-colors"
          >
            VIEW ALL PRODUCTS
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <HeroSlider />
      <WeeklyBest />
      <NewArrivals />
      <BestSection />
    </section>
  )
}

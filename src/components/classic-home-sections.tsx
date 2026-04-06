import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { HeroSlider } from "components/hero-slider"
import { WeeklyBest } from "components/weekly-best"
import { NewArrivals } from "components/new-arrivals"
import { BestSection } from "components/best-section"

export function ClassicHomeSections() {
  return (
    <section id="classic-view" className="bg-white scroll-mt-20">
      <div className="border-y border-black/8 bg-[#f7f1ea]">
        <div className="mx-auto max-w-[1220px] px-4 py-8 text-center md:px-8 md:py-10 lg:px-12">
          <p className="text-[10px] tracking-[0.22em] text-neutral-500">CLASSIC VIEW</p>
          <h2 className="mt-2 font-serif text-[1.9rem] tracking-[-0.03em] text-neutral-900 md:text-[2.3rem]">
            Original Storefront Flow
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[13px] leading-6 text-neutral-600 md:text-[14px]">
            After the editorial opening, move straight into the familiar shopping flow with the same restrained rhythm.
          </p>
          <Link
            to="/new-arrivals"
            className="mt-5 inline-flex items-center gap-2 border-b border-neutral-900 pb-1 text-[10px] tracking-[0.2em] text-neutral-900"
          >
            SHOP THIS FLOW
            <ArrowRight size={14} />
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

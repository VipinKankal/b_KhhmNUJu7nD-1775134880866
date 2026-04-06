import { Header } from "components/header"
import { HomeShowcase } from "components/home-showcase"
import { ClassicHomeSections } from "components/classic-home-sections"
import { Footer } from "components/footer"

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f3ef]">
      <Header />
      <HomeShowcase />
      <ClassicHomeSections />
      <Footer />
    </div>
  )
}

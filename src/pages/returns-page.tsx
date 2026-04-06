import { Footer } from "components/footer"
import { Header } from "components/header"
import { ReturnsHistoryPage } from "components/returns-history-page"

export function ReturnsPageRoute() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ReturnsHistoryPage />
      </main>
      <Footer />
    </div>
  )
}

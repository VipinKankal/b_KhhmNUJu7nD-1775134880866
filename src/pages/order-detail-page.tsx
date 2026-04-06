import { Header } from "components/header"
import { Footer } from "components/footer"
import { OrderDetailPage } from "components/order-detail-page"

export function OrderDetailRoute() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <OrderDetailPage />
      </main>
      <Footer />
    </div>
  )
}

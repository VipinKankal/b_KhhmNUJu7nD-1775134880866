import { Header } from "components/header"
import { Footer } from "components/footer"
import { OrderSuccessPage } from "components/order-success-page"

export function CheckoutSuccessRoute() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <OrderSuccessPage />
      </main>
      <Footer />
    </div>
  )
}

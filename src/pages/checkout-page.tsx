import { Header } from "components/header"
import { CheckoutPage } from "components/checkout-page"

export function CheckoutPageRoute() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <CheckoutPage />
      </main>
    </div>
  )
}

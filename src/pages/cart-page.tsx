import { Header } from "components/header"
import { Footer } from "components/footer"
import { CartPage } from "components/cart-page"

export function CartPageRoute() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <CartPage />
      </main>
      <Footer />
    </div>
  )
}

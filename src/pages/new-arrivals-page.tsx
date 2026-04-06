import { Header } from "components/header"
import { Footer } from "components/footer"
import { ProductListing } from "components/product-listing"
import { getNewProducts } from "data/products"

export function NewArrivalsPage() {
  const products = getNewProducts()

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ProductListing products={products} title="New Arrivals" fineTune390 />
      </main>
      <Footer />
    </div>
  )
}

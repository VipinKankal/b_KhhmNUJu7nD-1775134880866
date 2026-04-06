import { Header } from "components/header"
import { Footer } from "components/footer"
import { ProductListing } from "components/product-listing"
import { getSaleProducts } from "data/products"

export function SalePage() {
  const products = getSaleProducts()

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ProductListing products={products} title="Sale" fineTune390 />
      </main>
      <Footer />
    </div>
  )
}

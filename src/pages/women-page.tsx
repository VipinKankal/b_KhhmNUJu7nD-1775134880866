import { Header } from "components/header"
import { Footer } from "components/footer"
import { ProductListing } from "components/product-listing"
import { getProductsByCategory } from "data/products"

export function WomenPage() {
  const products = getProductsByCategory("women")

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ProductListing products={products} title="Women's Collection" fineTune390 />
      </main>
      <Footer />
    </div>
  )
}

import { useSearchParams } from "react-router-dom"
import { Header } from "components/header"
import { Footer } from "components/footer"
import { ProductListing } from "components/product-listing"
import { products } from "data/products"

export function SearchPageRoute() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get("q") ?? ""

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ProductListing
          products={products}
          title={query ? `Search: ${query}` : "Search"}
          initialQuery={query}
          fineTune390
        />
      </main>
      <Footer />
    </div>
  )
}

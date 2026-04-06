import { useParams } from "react-router-dom"
import { Header } from "components/header"
import { Footer } from "components/footer"
import { ProductDetail } from "components/product-detail"
import { getProductById } from "data/products"
import { NotFoundPage } from "pages/not-found-page"

export function ProductPageRoute() {
  const { id } = useParams<{ id: string }>()
  const product = id ? getProductById(id) : undefined

  if (!product) {
    return <NotFoundPage />
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ProductDetail product={product} />
      </main>
      <Footer />
    </div>
  )
}

import { Suspense, lazy } from "react"
import { Routes, Route } from "react-router-dom"
import { CartProvider } from "context/cart-context"
import { AuthProvider } from "context/auth-context"
import { CartDrawer } from "components/cart-drawer"
import { MobileBottomNav } from "components/mobile-bottom-nav"
import { Toaster } from "components/ui/sonner"
import { RequireAuth } from "components/require-auth"
import { HeaderSkeleton, ProductGridSkeleton } from "components/page-skeletons"

const HomePage = lazy(() => import("pages/home-page").then((module) => ({ default: module.HomePage })))
const MenPage = lazy(() => import("pages/men-page").then((module) => ({ default: module.MenPage })))
const WomenPage = lazy(() => import("pages/women-page").then((module) => ({ default: module.WomenPage })))
const SalePage = lazy(() => import("pages/sale-page").then((module) => ({ default: module.SalePage })))
const NewArrivalsPage = lazy(() =>
  import("pages/new-arrivals-page").then((module) => ({ default: module.NewArrivalsPage }))
)
const CartPageRoute = lazy(() => import("pages/cart-page").then((module) => ({ default: module.CartPageRoute })))
const CheckoutPageRoute = lazy(() =>
  import("pages/checkout-page").then((module) => ({ default: module.CheckoutPageRoute }))
)
const CheckoutSuccessRoute = lazy(() =>
  import("pages/checkout-success-page").then((module) => ({ default: module.CheckoutSuccessRoute }))
)
const AccountPageRoute = lazy(() =>
  import("pages/account-page").then((module) => ({ default: module.AccountPageRoute }))
)
const ReturnsPageRoute = lazy(() =>
  import("pages/returns-page").then((module) => ({ default: module.ReturnsPageRoute }))
)
const OrderDetailRoute = lazy(() =>
  import("pages/order-detail-page").then((module) => ({ default: module.OrderDetailRoute }))
)
const WishlistPageRoute = lazy(() =>
  import("pages/wishlist-page").then((module) => ({ default: module.WishlistPageRoute }))
)
const ProductPageRoute = lazy(() =>
  import("pages/product-page").then((module) => ({ default: module.ProductPageRoute }))
)
const SearchPageRoute = lazy(() =>
  import("pages/search-page").then((module) => ({ default: module.SearchPageRoute }))
)
const LoginPageRoute = lazy(() =>
  import("pages/login-page").then((module) => ({ default: module.LoginPageRoute }))
)
const CustomerCarePage = lazy(() =>
  import("pages/customer-care-page").then((module) => ({ default: module.CustomerCarePage }))
)
const NotFoundPage = lazy(() =>
  import("pages/not-found-page").then((module) => ({ default: module.NotFoundPage }))
)

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#fbf8f3]">
      <HeaderSkeleton />
      <ProductGridSkeleton />
    </div>
  )
}

export function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="pb-safe md:pb-0">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/men" element={<MenPage />} />
              <Route path="/women" element={<WomenPage />} />
              <Route path="/sale" element={<SalePage />} />
              <Route path="/new-arrivals" element={<NewArrivalsPage />} />
              <Route path="/cart" element={<CartPageRoute />} />
              <Route path="/checkout" element={<CheckoutPageRoute />} />
              <Route path="/checkout/success" element={<CheckoutSuccessRoute />} />
              <Route path="/login" element={<LoginPageRoute />} />
              <Route path="/customer-care" element={<CustomerCarePage />} />
              <Route
                path="/account"
                element={
                  <RequireAuth>
                    <AccountPageRoute />
                  </RequireAuth>
                }
              />
              <Route
                path="/account/returns"
                element={
                  <RequireAuth>
                    <ReturnsPageRoute />
                  </RequireAuth>
                }
              />
              <Route
                path="/account/orders/:id"
                element={
                  <RequireAuth>
                    <OrderDetailRoute />
                  </RequireAuth>
                }
              />
              <Route
                path="/wishlist"
                element={
                  <RequireAuth>
                    <WishlistPageRoute />
                  </RequireAuth>
                }
              />
              <Route path="/product/:id" element={<ProductPageRoute />} />
              <Route path="/search" element={<SearchPageRoute />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>
        <CartDrawer />
        <MobileBottomNav />
        <Toaster position="top-right" richColors closeButton />
      </CartProvider>
    </AuthProvider>
  )
}

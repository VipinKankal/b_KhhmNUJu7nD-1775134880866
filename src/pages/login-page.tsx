import { Footer } from "components/footer"
import { Header } from "components/header"
import { LoginPage } from "components/login-page"

export function LoginPageRoute() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <LoginPage />
      </main>
      <Footer />
    </div>
  )
}

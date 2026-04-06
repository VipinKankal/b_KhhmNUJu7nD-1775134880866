import { Header } from "components/header"
import { Footer } from "components/footer"
import { AccountPage } from "components/account-page"

export function AccountPageRoute() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <AccountPage />
      </main>
      <Footer />
    </div>
  )
}

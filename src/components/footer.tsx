import { Instagram, Globe } from "lucide-react"
import { Link } from "react-router-dom"

const languages = [
  { code: "KR", label: "KR" },
  { code: "CN", label: "CN" },
  { code: "EN", label: "EN", active: true },
  { code: "JP", label: "JP" },
]

const footerLinks = [
  { label: "WOMEN", href: "/women" },
  { label: "MEN", href: "/men" },
  { label: "NEW ARRIVALS", href: "/new-arrivals" },
  { label: "SALE", href: "/sale" },
  { label: "SEARCH", href: "/search" },
  { label: "CUSTOMER CARE", href: "/customer-care" },
]

export function Footer() {
  return (
    <footer className="border-t border-black/8 bg-[#f6f2eb]">
      <div className="mx-auto max-w-3xl px-4 py-8 md:px-8 md:py-14">
        <div className="mb-4 text-center">
          <h2 className="font-serif text-[15px] tracking-[-0.03em] text-neutral-800 md:text-lg">Maybebaby and Dearest</h2>
        </div>

        <div className="mb-6 flex justify-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[8px] uppercase tracking-[0.18em] text-neutral-600 transition-colors hover:text-neutral-900"
          >
            <Instagram size={12} />
            <span>Instagram</span>
          </a>
        </div>

        <div className="mb-4 flex items-center justify-center gap-2">
          <Globe size={12} className="text-neutral-500" />
          {languages.map((lang, index) => (
            <div key={lang.code} className="flex items-center">
              {index > 0 && <span className="mx-1 text-neutral-400">-</span>}
              <button
                type="button"
                className={`px-1.5 py-0.5 text-[9px] tracking-[0.14em] transition-colors ${
                  lang.active
                    ? "text-neutral-900 underline underline-offset-4"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                {lang.label}
              </button>
            </div>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-x-2 gap-y-1 text-[8px] tracking-[0.12em] text-neutral-500">
          {footerLinks.map((link, index) => (
            <div key={link.label} className="flex items-center">
              <Link to={link.href} className="transition-colors hover:text-neutral-800">
                {link.label}
              </Link>
              {index < footerLinks.length - 1 && <span className="ml-2 text-neutral-300">-</span>}
            </div>
          ))}
        </div>

        <div className="mb-6 border-y border-black/8 py-4 text-center text-xs text-neutral-500">
          <p className="mb-2 text-[11px] text-neutral-600">Customer Care: support@dearest-store.example</p>
          <p className="text-[8px] leading-4">
            Mon-Fri 10:00-17:00
            <br />
            Average response time under 24 hours
          </p>
        </div>

        <div className="text-center text-[8px] leading-4 text-neutral-400">
          <p className="mb-1">
            CEO: Hong Gildong | Business Registration: 123-45-67890 | Mail-order business report: 2026-Seoul Gangnam-12345
          </p>
          <p className="mb-1">Address: 123 Gangnam-daero, Gangnam-gu, Seoul, Republic of Korea</p>
          <p>&copy; Free Business Trading Membership ID:FT007 | Email: Maybe@babymutualtrading.com</p>
          <p className="mt-1">Hosting by CAFE24 Inc. | E-commerce operator registration information</p>
        </div>
      </div>
    </footer>
  )
}

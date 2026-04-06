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
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <div className="mb-6 text-center">
          <h2 className="text-[18px] md:text-[20px] font-bold text-neutral-900">Dearest Store</h2>
          <p className="mt-2 text-[13px] text-neutral-600">Timeless Fashion for Modern Life</p>
        </div>

        <div className="mb-7 flex justify-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] font-semibold text-neutral-700 transition-colors hover:text-neutral-900"
          >
            <Instagram size={16} />
            <span>Follow on Instagram</span>
          </a>
        </div>

        <div className="mb-5 flex items-center justify-center gap-3">
          <Globe size={14} className="text-neutral-500" />
          {languages.map((lang, index) => (
            <div key={lang.code} className="flex items-center">
              {index > 0 && <span className="mx-2 text-neutral-300">|</span>}
              <button
                type="button"
                className={`px-2 py-1 text-[10px] tracking-[0.08em] font-semibold transition-colors ${
                  lang.active
                    ? "text-neutral-900 underline underline-offset-2"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                {lang.label}
              </button>
            </div>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-x-3 gap-y-1.5 text-[11px] tracking-[0.08em] font-semibold text-neutral-700">
          {footerLinks.map((link, index) => (
            <div key={link.label} className="flex items-center">
              <Link to={link.href} className="transition-colors hover:text-neutral-900">
                {link.label}
              </Link>
              {index < footerLinks.length - 1 && <span className="ml-3 text-neutral-300">•</span>}
            </div>
          ))}
        </div>

        <div className="mb-7 border-y border-neutral-200 py-6 text-center text-sm text-neutral-700">
          <p className="mb-2 text-[12px] font-semibold">Customer Support</p>
          <p className="text-[11px] text-neutral-600 leading-5">
            support@dearest-store.example<br />
            Mon-Fri 10:00-17:00 EST<br />
            Average response time: Under 24 hours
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

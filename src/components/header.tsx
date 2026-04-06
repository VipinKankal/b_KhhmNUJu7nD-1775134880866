"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Search, Heart, Menu, X, ShoppingBag, User, ChevronDown } from "lucide-react"
import { useCart } from "context/cart-context"
import { useAuth } from "context/auth-context"
import { products } from "data/products"

const womenCategories = [
  { label: "New In", href: "/new-arrivals" },
  { label: "Best", href: "/women" },
  { label: "Outer", href: "/women?category=Outer" },
  { label: "Knitwear", href: "/women?category=Knitwear" },
  { label: "Top", href: "/women?category=Top" },
  { label: "Shirt", href: "/women?category=Shirt" },
  { label: "Pants", href: "/women?category=Pants" },
  { label: "Skirt", href: "/women?category=Skirt" },
  { label: "Sale", href: "/sale" },
]

const menCategories = [
  { label: "New In", href: "/new-arrivals" },
  { label: "Best", href: "/men" },
  { label: "Outer", href: "/men?category=Outer" },
  { label: "Knitwear", href: "/men?category=Knitwear" },
  { label: "Top", href: "/men?category=Top" },
  { label: "Shirt", href: "/men?category=Shirt" },
  { label: "Pants", href: "/men?category=Pants" },
  { label: "Sale", href: "/sale" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1)
  const [announcementDismissed, setAnnouncementDismissed] = useState(false)
  const suggestionRefs = useRef<Array<HTMLButtonElement | null>>([])
  const navigate = useNavigate()
  const { totalItems } = useCart()
  const { isAuthenticated, logout } = useAuth()
  const trendingSearches = ["Knitwear", "Outer", "New In", "Best Sellers", "Pants"]
  const announcementMessage = "NEW DROP LIVE  TODAY | FREE SHIPPING OVER $120 | UPI / COD READY"
  const accountHref = isAuthenticated ? "/account" : "/login"
  const returnsHref = isAuthenticated ? "/account/returns" : "/login?next=/account/returns"
  const quickLinks = [
    { label: "Wishlist", href: "/wishlist" },
    { label: "Bag", href: "/cart" },
    { label: isAuthenticated ? "Account" : "Login", href: accountHref },
    { label: "Customer Care", href: "/customer-care" },
  ]

  const suggestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return []
    return products
      .filter((product) =>
        `${product.name} ${product.description} ${product.subcategory}`.toLowerCase().includes(query),
      )
      .slice(0, 5)
  }, [searchQuery])

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem("announcement_dismissed") === "1"
      setAnnouncementDismissed(dismissed)
    } catch {
      setAnnouncementDismissed(false)
    }
  }, [])

  useEffect(() => {
    setActiveSuggestionIndex(-1)
  }, [searchQuery, searchOpen])

  useEffect(() => {
    if (activeSuggestionIndex < 0 || activeSuggestionIndex >= suggestions.length) return
    suggestionRefs.current[activeSuggestionIndex]?.scrollIntoView({ block: "nearest" })
  }, [activeSuggestionIndex, suggestions.length])

  const openSearch = () => {
    setSearchOpen(true)
    setMobileMenuOpen(false)
    try {
      const raw = localStorage.getItem("recent_searches")
      const parsed = raw ? (JSON.parse(raw) as string[]) : []
      setRecentSearches(parsed.slice(0, 5))
    } catch {
      setRecentSearches([])
    }
  }

  const submitSearch = (value: string) => {
    const query = value.trim()
    if (!query) return
    const nextRecent = [query, ...recentSearches.filter((item) => item !== query)].slice(0, 5)
    localStorage.setItem("recent_searches", JSON.stringify(nextRecent))
    setRecentSearches(nextRecent)
    setSearchOpen(false)
    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  const clearRecentSearches = () => {
    try {
      localStorage.removeItem("recent_searches")
    } catch {
      // no-op
    }
    setRecentSearches([])
  }

  const dismissAnnouncement = () => {
    setAnnouncementDismissed(true)
    try {
      localStorage.setItem("announcement_dismissed", "1")
    } catch {
      // no-op
    }
  }

  const handleDesktopMenuKeyDown = (event: React.KeyboardEvent<HTMLAnchorElement>, menu: "women" | "men") => {
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
      event.preventDefault()
      setActiveDropdown(menu)
      return
    }

    if (event.key === "Escape") {
      setActiveDropdown(null)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/8 bg-[rgba(251,248,243,0.94)] backdrop-blur-md">
      {!announcementDismissed && (
        <div className="border-b border-black/6 bg-[#f8f2e8]">
          <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 md:px-8 lg:px-12">
            <p className="truncate text-[9px] tracking-[0.18em] text-neutral-600 transition-transform duration-500 hover:translate-x-0.5">
              {announcementMessage}
            </p>
            <button
              type="button"
              onClick={dismissAnnouncement}
              className="ml-3 flex h-6 w-6 items-center justify-center text-neutral-500 transition-colors hover:text-neutral-900"
              aria-label="Dismiss announcement"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}
      <div className="hidden border-b border-black/6 md:block">
        <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12">
          <div className="flex h-9 items-center justify-between text-[9px] tracking-[0.22em] text-neutral-500">
            <div className="hidden items-center gap-4 md:flex">
              <Link to="/women" className="editorial-link transition-colors hover:text-neutral-800">WOMEN</Link>
              <span className="text-neutral-300">/</span>
              <Link to="/men" className="editorial-link transition-colors hover:text-neutral-800">MEN</Link>
              <span className="text-neutral-300">/</span>
              <Link to="/new-arrivals" className="editorial-link transition-colors hover:text-neutral-800">NEW THIS WEEK</Link>
            </div>
            <div className="hidden items-center gap-5 md:flex">
              <Link to="/customer-care" className="editorial-link transition-colors hover:text-neutral-800">CUSTOMER CARE</Link>
              {isAuthenticated ? (
                <button type="button" onClick={logout} className="editorial-link transition-colors hover:text-neutral-800">LOGOUT</button>
              ) : (
                <Link to="/login" className="editorial-link transition-colors hover:text-neutral-800">LOGIN</Link>
              )}
              <Link to={accountHref} className="editorial-link transition-colors hover:text-neutral-800">ACCOUNT</Link>
            </div>
            <div className="text-[10px] tracking-[0.18em] text-neutral-500 md:hidden">DEAREST STORE</div>
          </div>
        </div>
      </div>

      <div>
        <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12">
          <div className="flex h-[52px] items-center justify-between min-[390px]:h-[54px] md:h-[64px] lg:h-[78px]">
            <div className="flex items-center gap-2 md:gap-4">
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-900 min-[390px]:h-9 min-[390px]:w-9 lg:hidden"
                onClick={() => setMobileMenuOpen((value) => !value)}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-store-menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <button
                type="button"
                className="hidden h-9 w-9 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-900 md:flex"
                aria-label="Search"
                onClick={openSearch}
              >
                <Search size={16} />
              </button>
            </div>

            <nav className="hidden items-center gap-7 lg:flex">
              <div className="relative" onMouseEnter={() => setActiveDropdown("women")} onMouseLeave={() => setActiveDropdown(null)}>
                <Link
                  to="/women"
                  className="editorial-link flex items-center gap-1 py-5 text-[11px] tracking-[0.26em] text-neutral-800 transition-colors hover:text-neutral-600"
                  aria-expanded={activeDropdown === "women"}
                  aria-haspopup="menu"
                  onFocus={() => setActiveDropdown("women")}
                  onKeyDown={(event) => handleDesktopMenuKeyDown(event, "women")}
                >
                  WOMEN <ChevronDown size={14} />
                </Link>
                {activeDropdown === "women" && (
                  <div
                    className="ambient-panel absolute left-0 top-full z-50 min-w-[210px] border border-black/8 bg-[rgba(255,253,250,0.98)] px-6 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
                    role="menu"
                    aria-label="Women categories"
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        setActiveDropdown(null)
                      }
                    }}
                  >
                    {womenCategories.map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        role="menuitem"
                        className="block py-2 text-[12px] tracking-[0.08em] text-neutral-600 transition-colors hover:text-neutral-900"
                        onFocus={() => setActiveDropdown("women")}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative" onMouseEnter={() => setActiveDropdown("men")} onMouseLeave={() => setActiveDropdown(null)}>
                <Link
                  to="/men"
                  className="editorial-link flex items-center gap-1 py-5 text-[11px] tracking-[0.26em] text-neutral-800 transition-colors hover:text-neutral-600"
                  aria-expanded={activeDropdown === "men"}
                  aria-haspopup="menu"
                  onFocus={() => setActiveDropdown("men")}
                  onKeyDown={(event) => handleDesktopMenuKeyDown(event, "men")}
                >
                  MEN <ChevronDown size={14} />
                </Link>
                {activeDropdown === "men" && (
                  <div
                    className="ambient-panel absolute left-0 top-full z-50 min-w-[210px] border border-black/8 bg-[rgba(255,253,250,0.98)] px-6 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
                    role="menu"
                    aria-label="Men categories"
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        setActiveDropdown(null)
                      }
                    }}
                  >
                    {menCategories.map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        role="menuitem"
                        className="block py-2 text-[12px] tracking-[0.08em] text-neutral-600 transition-colors hover:text-neutral-900"
                        onFocus={() => setActiveDropdown("men")}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/new-arrivals" className="editorial-link text-[11px] tracking-[0.26em] text-neutral-800 transition-colors hover:text-neutral-600">NEW ARRIVALS</Link>
              <Link to="/sale" className="editorial-link text-[11px] tracking-[0.26em] text-[#a25d54] transition-colors hover:text-[#8e4e46]">SALE</Link>
            </nav>

            <Link to="/" className="flex flex-col items-center leading-none transition-transform duration-300 hover:scale-[1.015]">
              <h1 className="font-serif text-[1.5rem] italic tracking-[-0.04em] text-neutral-900 min-[390px]:text-[1.66rem] md:text-[2.45rem] lg:text-[2.85rem]">Dearest</h1>
              <span className="mt-0.5 text-[7px] tracking-[0.34em] text-neutral-500 md:text-[9px]">MAYBE BABY</span>
            </Link>

            <nav className="flex items-center gap-1 md:gap-2 lg:gap-3">
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-900 md:hidden"
                aria-label="Search"
                onClick={openSearch}
              >
                <Search size={15} />
              </button>
              <Link to={accountHref} className="flex h-9 w-9 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-900">
                <User size={16} className="text-neutral-700" />
              </Link>
              <Link to="/wishlist" className="hidden h-9 w-9 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-900 md:flex" aria-label="Wishlist">
                <Heart size={17} className="text-neutral-700" />
              </Link>
              <Link
                to="/cart"
                className="relative flex h-9 w-9 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-900"
                aria-label="Open cart"
              >
                <ShoppingBag size={16} className="text-neutral-700" />
                {totalItems > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[9px] text-white">
                    {totalItems}
                  </span>
                )}
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-black/8 bg-[rgba(255,252,248,0.985)] lg:hidden">
          <nav id="mobile-store-menu" className="mx-auto max-h-[calc(100dvh-104px)] max-w-7xl overflow-y-auto px-4 py-3" aria-label="Mobile store menu">
            <div className="mb-4 flex items-center justify-between border-b border-black/8 pb-3">
              <div>
                <p className="text-[9px] tracking-[0.22em] text-neutral-500">BROWSE DEAREST</p>
                <p className="mt-1 font-serif text-[1.4rem] text-neutral-900">Browse store</p>
              </div>
              <Link to={returnsHref} className="text-[9px] tracking-[0.18em] text-neutral-500 underline underline-offset-4" onClick={() => setMobileMenuOpen(false)}>
                RETURNS
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <div className="border-b border-black/8 pb-2 text-[9px] tracking-[0.24em] text-neutral-900">WOMEN</div>
                {womenCategories.map((item) => (
                  <Link key={item.label} to={item.href} className="block py-2 text-[13px] text-neutral-600 hover:text-neutral-900" onClick={() => setMobileMenuOpen(false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
              <div>
                <div className="border-b border-black/8 pb-2 text-[9px] tracking-[0.24em] text-neutral-900">MEN</div>
                {menCategories.map((item) => (
                  <Link key={item.label} to={item.href} className="block py-2 text-[13px] text-neutral-600 hover:text-neutral-900" onClick={() => setMobileMenuOpen(false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-black/8 pt-4 text-sm text-neutral-600">
              <div className="mb-3 text-[9px] tracking-[0.22em] text-neutral-500">QUICK LINKS</div>
              <div className="grid grid-cols-2 gap-2">
                {quickLinks.map((item) => (
                  <Link key={item.label} to={item.href} className="border border-black/8 bg-white px-3 py-2 text-[11px] tracking-[0.14em] text-neutral-700" onClick={() => setMobileMenuOpen(false)}>
                    {item.label.toUpperCase()}
                  </Link>
                ))}
              </div>
              <button type="button" onClick={openSearch} className="mt-4 w-full border border-neutral-900 bg-neutral-900 px-4 py-3 text-[10px] tracking-[0.18em] text-white">
                SEARCH THE STORE
              </button>
            </div>
          </nav>
        </div>
      )}

      {searchOpen && (
        <div className="ambient-panel absolute inset-x-0 top-full z-[60] border-b border-black/8 bg-[rgba(255,252,248,0.98)] shadow-[0_20px_50px_rgba(0,0,0,0.08)] backdrop-blur" role="dialog" aria-modal="true" aria-label="Search store">
          <div className="mx-auto max-w-4xl px-4 py-4 md:px-8">
            <div className="flex items-center gap-3 border border-black/10 bg-white px-4">
              <Search size={16} className="text-neutral-500" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" && suggestions.length > 0) {
                    event.preventDefault()
                    setActiveSuggestionIndex((value) => Math.min(value + 1, suggestions.length - 1))
                    return
                  }
                  if (event.key === "ArrowUp" && suggestions.length > 0) {
                    event.preventDefault()
                    setActiveSuggestionIndex((value) => Math.max(value - 1, 0))
                    return
                  }
                  if (event.key === "Enter") {
                    if (activeSuggestionIndex >= 0 && activeSuggestionIndex < suggestions.length) {
                      setSearchOpen(false)
                      navigate(`/product/${suggestions[activeSuggestionIndex].id}`)
                    } else {
                      submitSearch(searchQuery)
                    }
                  }
                  if (event.key === "Escape") {
                    setSearchOpen(false)
                  }
                }}
                placeholder="Search products, categories, moods"
                className="h-12 flex-1 bg-transparent text-[13px] text-neutral-800 outline-none placeholder:text-neutral-400"
                aria-label="Search products"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="text-neutral-500 transition-colors hover:text-neutral-900">
                <X size={18} />
              </button>
            </div>

            {suggestions.length > 0 ? (
              <div className="mt-4 grid gap-2">
                <div className="mb-1 text-[9px] tracking-[0.22em] text-neutral-500">INSTANT RESULTS</div>
                {suggestions.map((product, index) => (
                  <button
                    key={product.id}
                    ref={(element) => {
                      suggestionRefs.current[index] = element
                    }}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false)
                      navigate(`/product/${product.id}`)
                    }}
                    onMouseEnter={() => {
                      setActiveSuggestionIndex(index)
                    }}
                    className={`flex items-center gap-3 border p-2.5 text-left transition-colors ${
                      activeSuggestionIndex >= 0 && suggestions[activeSuggestionIndex]?.id === product.id
                        ? "border-neutral-900 bg-[#fcf7f0]"
                        : "border-black/8 bg-white hover:border-neutral-900"
                    }`}
                  >
                    <img src={product.image} alt={product.name} className="h-16 w-14 object-cover object-top" />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-[13px] text-neutral-900">{product.name}</p>
                      <p className="mt-1 text-[10px] tracking-[0.14em] text-neutral-500">{product.subcategory.toUpperCase()}</p>
                    </div>
                    <span className="text-[12px] text-neutral-700">${product.price.toFixed(2)}</span>
                  </button>
                ))}
                <button type="button" onClick={() => submitSearch(searchQuery)} className="mt-1 text-left text-[10px] tracking-[0.18em] text-[#aa655c] underline underline-offset-4">
                  VIEW ALL RESULTS
                </button>
              </div>
            ) : (
              <div className="mt-4 grid gap-5 md:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="text-[9px] tracking-[0.22em] text-neutral-500">
                      {recentSearches.length > 0 ? "RECENT SEARCHES" : "TRENDING SEARCHES"}
                    </p>
                    {recentSearches.length > 0 && (
                      <button
                        type="button"
                        onClick={clearRecentSearches}
                        className="text-[9px] tracking-[0.16em] text-neutral-500 underline underline-offset-4 transition-colors hover:text-neutral-900"
                      >
                        CLEAR ALL
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(recentSearches.length > 0 ? recentSearches : trendingSearches).map((term) => (
                      <button key={term} type="button" onClick={() => submitSearch(term)} className="border border-black/8 bg-white px-3 py-2 text-[10px] tracking-[0.16em] text-neutral-700">
                        {term.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-[9px] tracking-[0.22em] text-neutral-500">TRENDING CATEGORIES</p>
                  <div className="grid grid-cols-2 gap-2">
                    {["Women", "Men", "Outer", "Knitwear"].map((term) => (
                      <button key={term} type="button" onClick={() => submitSearch(term)} className="border border-black/8 bg-white px-3 py-2 text-[10px] tracking-[0.16em] text-neutral-700">
                        {term.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

"use client"

import { Link, useLocation } from "react-router-dom"
import { Heart, Home, Search, ShoppingBag, User } from "lucide-react"
import { useCart } from "context/cart-context"
import { useAuth } from "context/auth-context"

export function MobileBottomNav() {
  const { pathname } = useLocation()
  const { totalItems } = useCart()
  const { isAuthenticated } = useAuth()
  const accountHref = isAuthenticated ? "/account" : "/login"
  const accountLabel = isAuthenticated ? "ACCOUNT" : "LOGIN"

  const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`)

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-[rgba(251,248,243,0.96)] backdrop-blur md:hidden">
      <div className="mb-safe grid h-[58px] grid-cols-5 min-[390px]:h-[60px]">
        <Link to="/" aria-current={pathname === "/" ? "page" : undefined} className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 text-[8px] tracking-[0.1em] ${pathname === "/" ? "text-neutral-900" : "text-neutral-500"}`}>
          <Home size={16} />
          <span>HOME</span>
        </Link>
        <Link to="/search" aria-current={isActive("/search") ? "page" : undefined} className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 text-[8px] tracking-[0.1em] ${isActive("/search") ? "text-neutral-900" : "text-neutral-500"}`}>
          <Search size={16} />
          <span>SEARCH</span>
        </Link>
        <Link to="/wishlist" aria-current={isActive("/wishlist") ? "page" : undefined} className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 text-[8px] tracking-[0.1em] ${isActive("/wishlist") ? "text-neutral-900" : "text-neutral-500"}`}>
          <Heart size={16} />
          <span>WISHLIST</span>
        </Link>
        <Link
          to="/cart"
          aria-current={isActive("/cart") ? "page" : undefined}
          className={`relative flex min-h-[42px] flex-col items-center justify-center gap-0.5 text-[8px] tracking-[0.1em] ${isActive("/cart") ? "text-neutral-900" : "text-neutral-500"}`}
          aria-label="Open cart"
        >
          <ShoppingBag size={16} />
          <span>CART</span>
          {totalItems > 0 && (
            <span className="absolute right-3 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[8px] text-white">
              {totalItems}
            </span>
          )}
        </Link>
        <Link to={accountHref} aria-current={isActive("/account") || isActive("/login") ? "page" : undefined} className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 text-[8px] tracking-[0.1em] ${isActive("/account") || isActive("/login") ? "text-neutral-900" : "text-neutral-500"}`}>
          <User size={16} />
          <span>{accountLabel}</span>
        </Link>
      </div>
    </nav>
  )
}

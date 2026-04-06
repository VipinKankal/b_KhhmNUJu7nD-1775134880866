"use client"

import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { CreditCard, Heart, MapPin, Package, Search, User2 } from "lucide-react"
import { useCart } from "context/cart-context"
import { useAuth } from "context/auth-context"

const orderHistory = [
  {
    id: "DR-2026-041",
    status: "Delivered",
    total: "$128.00",
    date: "April 1, 2026",
    payment: "Visa ending 2048",
    eta: "Delivered on April 3, 2026",
    trackingId: "TRK-338104",
    items: [
      { productId: "m6", name: "Linen Field Shirt", size: "M", qty: 1, price: "$64.00", image: "/placeholder.jpg" },
      { productId: "m3", name: "Soft Pleat Trouser", size: "30", qty: 1, price: "$64.00", image: "/placeholder.jpg" },
    ],
  },
  {
    id: "DR-2026-018",
    status: "In Transit",
    total: "$92.00",
    date: "March 26, 2026",
    payment: "member@upi",
    eta: "Expected by April 7, 2026",
    trackingId: "TRK-337781",
    items: [{ productId: "m8", name: "Cotton Polo Shirt", size: "L", qty: 1, price: "$92.00", image: "/placeholder.jpg" }],
  },
  {
    id: "DR-2026-002",
    status: "Processing",
    total: "$64.00",
    date: "March 20, 2026",
    payment: "Cash on Delivery",
    eta: "Preparing shipment",
    trackingId: "Not assigned",
    items: [{ productId: "m1", name: "Classic Oxford Shirt", size: "M", qty: 2, price: "$64.00", image: "/placeholder.jpg" }],
  },
]

const addressBook = {
  label: "Primary address",
  name: "Dearest Member",
  lines: ["221B Spring Market Street", "Apartment 4C", "Brooklyn, NY 11201", "United States"],
}

const paymentMethods = [
  { label: "Visa ending 2048", note: "Default card for online checkout" },
  { label: "member@upi", note: "UPI ready for quick mobile checkout" },
  { label: "Cash on Delivery", note: "Available on eligible domestic orders" },
]

export function AccountPage() {
  const { totalItems } = useCart()
  const { session, logout } = useAuth()
  const [orderFilter, setOrderFilter] = useState<"All" | "Delivered" | "In Transit" | "Processing">("All")
  const [orderSearch, setOrderSearch] = useState("")
  const [orderSort, setOrderSort] = useState<"Newest" | "Oldest" | "High Value">("Newest")
  const visibleOrders = useMemo(
    () =>
      orderHistory
        .filter((order) => orderFilter === "All" || order.status === orderFilter)
        .filter((order) => {
          if (!orderSearch.trim()) return true
          const query = orderSearch.trim().toLowerCase()
          return (
            order.id.toLowerCase().includes(query) ||
            order.items.some((item) => item.name.toLowerCase().includes(query))
          )
        })
        .sort((a, b) => {
          if (orderSort === "Newest") return new Date(b.date).getTime() - new Date(a.date).getTime()
          if (orderSort === "Oldest") return new Date(a.date).getTime() - new Date(b.date).getTime()
          const aValue = Number(a.total.replace("$", ""))
          const bValue = Number(b.total.replace("$", ""))
          return bValue - aValue
        }),
    [orderFilter, orderSearch, orderSort],
  )

  return (
    <div className="bg-[#fbf8f3] px-4 py-6 md:px-8 md:py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 border-b border-black/8 pb-5 md:mb-8 md:pb-6">
          <p className="type-overline">MY ACCOUNT</p>
          <h1 className="type-display mt-2.5 md:mt-3">Your Dearest profile.</h1>
          <p className="type-body mt-4 max-w-2xl">
            A lightweight account area for recent orders, saved details, and quick access to your shopping flow.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div className="space-y-6">
            <div className="border border-black/8 bg-white p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3ede5] text-neutral-700">
                  <User2 size={22} />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-neutral-500">SIGNED IN AS</p>
                  <h2 className="mt-1 font-serif text-[1.55rem] text-neutral-900">Dearest Member</h2>
                </div>
              </div>
              <div className="mt-5 space-y-2.5 text-[13px] text-neutral-600">
                <p>Email: {session?.email ?? "member@dearest.store"}</p>
                <p>Preferred market: Global / EN</p>
                <p>Member level: Soft Edit Club</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="mt-5 border border-black/10 px-3 py-2 text-[10px] tracking-[0.16em] text-neutral-700 transition-colors hover:border-neutral-900"
              >
                LOGOUT
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Link to="/wishlist" className="border border-black/8 bg-white p-4.5 transition-colors hover:border-neutral-900">
                <Heart size={18} className="text-[#aa655c]" />
                <p className="mt-3 text-[10px] tracking-[0.18em] text-neutral-500">SAVED STYLES</p>
                <p className="mt-2 font-serif text-[2rem] text-neutral-900">12</p>
              </Link>
              <Link to="/cart" className="border border-black/8 bg-white p-4.5 transition-colors hover:border-neutral-900">
                <Package size={18} className="text-neutral-700" />
                <p className="mt-3 text-[10px] tracking-[0.18em] text-neutral-500">BAG ITEMS</p>
                <p className="mt-2 font-serif text-[2rem] text-neutral-900">{totalItems}</p>
              </Link>
            </div>

            <div className="border border-black/8 bg-white p-4.5">
              <div className="flex items-start justify-between gap-4 border-b border-black/8 pb-3.5">
                <div className="flex items-center gap-3">
                  <MapPin size={17} className="text-neutral-700" />
                  <div>
                    <p className="text-[10px] tracking-[0.2em] text-neutral-500">ADDRESS BOOK</p>
                    <h3 className="mt-1 font-serif text-[1.3rem] text-neutral-900">{addressBook.label}</h3>
                  </div>
                </div>
                <button type="button" className="text-[10px] tracking-[0.16em] text-[#aa655c] underline underline-offset-4">
                  ADD / EDIT
                </button>
              </div>
              <div className="mt-3.5 space-y-1 text-[12px] leading-5.5 text-neutral-600">
                <p className="text-neutral-900">{addressBook.name}</p>
                {addressBook.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            <div className="border border-black/8 bg-white p-4.5">
              <div className="flex items-start justify-between gap-4 border-b border-black/8 pb-3.5">
                <div className="flex items-center gap-3">
                  <CreditCard size={17} className="text-neutral-700" />
                  <div>
                    <p className="text-[10px] tracking-[0.2em] text-neutral-500">PAYMENT METHODS</p>
                    <h3 className="mt-1 font-serif text-[1.3rem] text-neutral-900">Saved preferences</h3>
                  </div>
                </div>
                <button type="button" className="text-[10px] tracking-[0.16em] text-[#aa655c] underline underline-offset-4">
                  MANAGE
                </button>
              </div>
              <div className="mt-3.5 space-y-2.5">
                {paymentMethods.map((method) => (
                  <div key={method.label} className="border border-black/8 bg-[#fcf7f0] px-3.5 py-2.5">
                    <p className="text-[12px] text-neutral-900">{method.label}</p>
                    <p className="mt-1 text-[11px] text-neutral-500">{method.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-black/8 bg-white p-5 md:p-6">
            <div className="flex items-end justify-between gap-4 border-b border-black/8 pb-5">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-neutral-500">RECENT ORDERS</p>
                <h2 className="mt-2 font-serif text-[2rem] text-neutral-900">Order history</h2>
              </div>
              <Link to="/checkout" className="text-[10px] tracking-[0.16em] text-[#aa655c] underline underline-offset-4">
                START NEW ORDER
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(["All", "Delivered", "In Transit", "Processing"] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setOrderFilter(filter)}
                  className={`border px-3 py-1.5 text-[10px] tracking-[0.16em] ${
                    orderFilter === filter ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600"
                  }`}
                >
                  {filter.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 border border-black/8 bg-[#fcf7f0] px-2.5 py-2">
              <label className="flex min-w-0 flex-1 items-center gap-2 px-1">
                <Search size={14} className="text-neutral-500" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(event) => setOrderSearch(event.target.value)}
                  placeholder="Search by order ID or item"
                  className="w-full bg-transparent text-[12px] text-neutral-700 outline-none placeholder:text-neutral-400"
                />
              </label>
              <span className="h-4 w-px bg-black/10" />
              <select
                value={orderSort}
                onChange={(event) => setOrderSort(event.target.value as "Newest" | "Oldest" | "High Value")}
                className="bg-transparent px-2 py-1 text-[11px] tracking-[0.12em] text-neutral-700 outline-none"
              >
                <option>Newest</option>
                <option>Oldest</option>
                <option>High Value</option>
              </select>
            </div>

            <div className="mt-6 border border-dashed border-black/20 bg-[#fcf7f0] p-5 text-center">
              <p className="text-sm text-neutral-700">Order list removed.</p>
            </div>

            <div className="mt-8 border-t border-black/8 pt-6">
              <div className="flex flex-wrap gap-3">
                <Link to="/wishlist" className="border border-black/8 px-4 py-3 text-[11px] tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-900">
                  SAVED ITEMS
                </Link>
                <Link to="/cart" className="border border-black/8 px-4 py-3 text-[11px] tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-900">
                  VIEW BAG
                </Link>
                <Link to="/new-arrivals" className="border border-black/8 px-4 py-3 text-[11px] tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-900">
                  SHOP NEW
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

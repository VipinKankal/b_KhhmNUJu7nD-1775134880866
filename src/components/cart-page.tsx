"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { Minus, Plus, X, ShoppingBag } from "lucide-react"
import { useCart } from "context/cart-context"
import { FreeShippingProgress } from "components/free-shipping-progress"
import { products } from "data/products"

export function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart, addItem } = useCart()
  const [savedItems, setSavedItems] = useState<typeof items>([])
  const [itemNotes, setItemNotes] = useState<Record<string, string>>({})
  const [undoItem, setUndoItem] = useState<(typeof items)[number] | null>(null)
  const undoTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const estimatedTotal = totalPrice + (totalPrice >= 100 ? 0 : 10)
  const cartProductIds = useMemo(() => new Set(items.map((item) => item.id.split("-")[0])), [items])
  const recommendations = useMemo(
    () => products.filter((product) => !cartProductIds.has(product.id)).slice(0, 8),
    [cartProductIds],
  )
  const couponSuggestions = useMemo(() => {
    if (totalPrice >= 150) return ["DEAREST10", "SOFTSHIP", "LOOK15"]
    if (totalPrice >= 100) return ["DEAREST10", "SOFTSHIP"]
    return ["SOFTSHIP", "WELCOME5"]
  }, [totalPrice])
  const totalUnits = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])
  const estimatedSavings = useMemo(
    () => items.reduce((sum, item) => sum + Math.max((item.quantity * 6), 0), 0),
    [items],
  )

  useEffect(() => {
    return () => {
      if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current)
    }
  }, [])

  const removeWithUndo = (id: string) => {
    const item = items.find((entry) => entry.id === id)
    if (!item) return
    removeItem(id)
    setUndoItem(item)
    if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current)
    undoTimeoutRef.current = setTimeout(() => {
      setUndoItem(null)
      undoTimeoutRef.current = null
    }, 6000)
  }

  const restoreRemovedItem = () => {
    if (!undoItem) return
    addItem(undoItem)
    setUndoItem(null)
    if (undoTimeoutRef.current) {
      clearTimeout(undoTimeoutRef.current)
      undoTimeoutRef.current = null
    }
  }

  const moveToSaved = (id: string) => {
    const item = items.find((entry) => entry.id === id)
    if (!item) return

    setSavedItems((prev) => {
      if (prev.some((entry) => entry.id === item.id)) return prev
      return [...prev, item]
    })
    removeItem(id)
  }

  const moveToBag = (id: string) => {
    const item = savedItems.find((entry) => entry.id === id)
    if (!item) return

    addItem(item)
    setSavedItems((prev) => prev.filter((entry) => entry.id !== id))
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[62vh] bg-[#fbf8f3] px-4 py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center border border-black/8 bg-white px-6 py-16 text-center">
          <ShoppingBag size={54} className="mb-6 text-neutral-300" />
          <h2 className="font-serif text-4xl tracking-[-0.03em] text-neutral-900">Your bag is empty</h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-neutral-500">
            Looks like you haven&apos;t added anything yet. Start with the latest edits.
          </p>
          <Link
            to="/"
            className="mt-8 bg-neutral-900 px-8 py-3 text-[11px] tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
          >
            CONTINUE SHOPPING
          </Link>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {[
              { label: "NEW ARRIVALS", href: "/new-arrivals" },
              { label: "WOMEN", href: "/women" },
              { label: "MEN", href: "/men" },
            ].map((entry) => (
              <Link
                key={entry.label}
                to={entry.href}
                className="border border-black/10 bg-[#fcf7f0] px-3 py-2 text-[10px] tracking-[0.16em] text-neutral-700"
              >
                {entry.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-x-hidden bg-[#fbf8f3] px-3 py-5 pb-[200px] md:px-8 md:py-12 md:pb-16 lg:px-12 lg:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-col gap-3 border-b border-black/8 pb-4 md:mb-8 md:pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="type-overline">SHOPPING BAG</p>
            <h1 className="type-display mt-2.5 md:mt-3">Your bag.</h1>
          </div>
          <button
            type="button"
            onClick={clearCart}
            className="w-fit text-[11px] tracking-[0.18em] text-[#aa655c] underline underline-offset-4"
          >
            CLEAR BAG
          </button>
        </div>

        <div className="mb-6 grid gap-3 md:mb-8 md:grid-cols-3">
          <div className="border border-black/8 bg-white px-4 py-4">
            <p className="text-[9px] tracking-[0.18em] text-neutral-500">BAG STATUS</p>
            <p className="mt-2 text-[13px] text-neutral-800">{totalUnits} item(s) ready for checkout</p>
          </div>
          <div className="border border-black/8 bg-white px-4 py-4">
            <p className="text-[9px] tracking-[0.18em] text-neutral-500">DELIVERY WINDOW</p>
            <p className="mt-2 text-[13px] text-neutral-800">{totalPrice >= 100 ? "Free shipping unlocked" : "Add a little more for free shipping"}</p>
          </div>
          <div className="border border-black/8 bg-white px-4 py-4">
            <p className="text-[9px] tracking-[0.18em] text-neutral-500">STYLE VALUE</p>
            <p className="mt-2 text-[13px] text-neutral-800">Estimated wardrobe value saved: ${estimatedSavings.toFixed(2)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1fr)_392px] xl:gap-10">
          <div className="min-w-0 space-y-3.5 md:space-y-4">
            {items.map((item) => (
              <article key={item.id} className="grid min-w-0 grid-cols-[76px_1fr] gap-3 border border-black/8 bg-white p-3 sm:grid-cols-[84px_1fr] md:grid-cols-[118px_1fr] md:gap-5 md:p-5">
                <div className="group aspect-[3/4] overflow-hidden bg-[#ece7df]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex min-w-0 flex-col gap-3.5 md:gap-4">
                  <div className="flex items-start justify-between gap-3 md:gap-4">
                    <div>
                      <h3 className="line-clamp-2 text-[14px] leading-5.5 text-neutral-800 md:text-[15px] md:leading-6">{item.name}</h3>
                      {item.size && <p className="mt-1 text-[12px] tracking-[0.12em] text-neutral-500">SIZE: {item.size}</p>}
                      {item.color && <p className="mt-1 text-[12px] tracking-[0.12em] text-neutral-500">COLOR: {item.color}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeWithUndo(item.id)}
                      aria-label={`Remove ${item.name} from bag`}
                      className="text-neutral-400 transition-colors hover:text-neutral-700"
                    >
                      <X size={17} />
                    </button>
                  </div>
                  <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div className="space-y-2.5 md:space-y-3">
                      <div className="flex w-fit items-center rounded-full border border-black/10 bg-[#f7f2ea] px-1 py-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-white"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-9 text-center text-sm text-neutral-800">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-white"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <button
                          type="button"
                          onClick={() => moveToSaved(item.id)}
                          className="text-[10px] tracking-[0.16em] text-neutral-500 underline underline-offset-4"
                        >
                          SAVE FOR LATER
                        </button>
                        <span className="text-[10px] tracking-[0.16em] text-neutral-400">EST. DELIVERY 4-7 DAYS</span>
                      </div>
                      <details className="w-full md:w-[320px]">
                        <summary className="cursor-pointer text-[10px] tracking-[0.16em] text-neutral-500">
                          ITEM NOTE
                        </summary>
                        <textarea
                          value={itemNotes[item.id] ?? ""}
                          onChange={(event) =>
                            setItemNotes((prev) => ({ ...prev, [item.id]: event.target.value }))
                          }
                          placeholder="Add a note for this item"
                          className="mt-2 min-h-20 w-full border border-black/8 bg-[#fcfaf7] px-3 py-2.5 text-[12px] text-neutral-700 focus:border-neutral-900 focus:outline-none"
                        />
                      </details>
                    </div>
                    <div className="md:text-right">
                      <p className="text-[11px] tracking-[0.16em] text-neutral-500">ITEM TOTAL</p>
                      <p className="mt-1 text-[15px] tracking-[0.08em] text-neutral-800">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {savedItems.length > 0 && (
              <section className="border border-black/8 bg-white p-4.5 md:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-black/8 pb-4">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-neutral-500">SAVED FOR LATER</p>
                    <h2 className="mt-1 font-serif text-[1.6rem] text-neutral-900">Hold these for later.</h2>
                  </div>
                  <p className="text-[11px] text-neutral-500">{savedItems.length} item(s)</p>
                </div>
                <div className="mt-4 space-y-3">
                  {savedItems.map((item) => (
                    <div key={item.id} className="grid grid-cols-[62px_1fr] items-center gap-3 border border-black/8 bg-[#fcf7f0] p-3 sm:grid-cols-[72px_1fr_auto]">
                      <div className="aspect-[3/4] overflow-hidden bg-[#ece7df]">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover object-top" />
                      </div>
                      <div>
                        <p className="text-[13px] text-neutral-900">{item.name}</p>
                        {item.size && <p className="mt-1 text-[11px] tracking-[0.12em] text-neutral-500">SIZE: {item.size}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => moveToBag(item.id)}
                        className="col-span-2 border border-black/8 px-3 py-2 text-[10px] tracking-[0.16em] text-neutral-700 transition-colors hover:border-neutral-900 sm:col-span-1"
                      >
                        MOVE TO BAG
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {recommendations.length > 0 && (
              <section className="border border-black/8 bg-white p-3.5 md:p-5">
                <div className="mb-2.5 flex items-center justify-between md:mb-4">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-neutral-500">YOU MAY ALSO LIKE</p>
                    <h2 className="mt-1 font-serif text-[1.18rem] leading-[1.1] text-neutral-900 md:text-[1.5rem]">Complete your bag.</h2>
                  </div>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1.5 [scrollbar-width:thin] scroll-smooth snap-x snap-mandatory md:gap-3">
                  {recommendations.map((product) => (
                    <article key={product.id} className="w-[158px] flex-shrink-0 snap-start border border-black/8 bg-[#fcf7f0] p-2 md:w-[198px] md:p-2.5">
                      <div className="aspect-[3/4] overflow-hidden bg-[#ece7df]">
                        <img src={product.image} alt={product.name} className="h-full w-full object-cover object-top" />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-4.5 text-neutral-800 md:mt-2 md:text-[12px]">{product.name}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <p className="text-[10.5px] tracking-[0.08em] text-neutral-700 md:text-[11px]">${product.price.toFixed(2)}</p>
                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              id: `${product.id}-${product.sizes[0] ?? "ONE"}-${product.colors[0]?.name ?? "Default"}`,
                              name: product.name,
                              price: product.price,
                              image: product.image,
                              quantity: 1,
                              size: product.sizes[0],
                              color: product.colors[0]?.name,
                            })
                          }
                          className="border border-black/10 bg-white px-2 py-1 text-[8.5px] tracking-[0.14em] text-neutral-700 md:px-2.5 md:text-[9px]"
                        >
                          ADD
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
          <div className="lg:sticky lg:top-[126px] lg:self-start">
            <div className="border border-black/8 bg-[linear-gradient(180deg,#ffffff,#fdf8f1)] p-6 shadow-[0_10px_30px_rgba(17,15,12,0.06)] md:p-7">
              <h2 className="font-serif text-3xl tracking-[-0.03em] text-neutral-900">Order Summary</h2>
              <div className="mt-6">
                <FreeShippingProgress total={totalPrice} />
              </div>
              <div className="mt-5 border border-black/8 bg-[#fcf7f0] px-4 py-3 text-[12px] text-neutral-600">
                <div className="flex items-center justify-between gap-3">
                  <span>Estimated delivery</span>
                  <span className="text-neutral-900">4-7 business days</span>
                </div>
              </div>
              <div className="mt-4 grid gap-2 md:grid-cols-2">
                <div className="border border-black/8 bg-white px-3 py-3 text-[11px] text-neutral-600">
                  <p className="text-[9px] tracking-[0.16em] text-neutral-500">BAG INSIGHT</p>
                  <p className="mt-2 text-neutral-900">{totalUnits} units across {items.length} line item(s)</p>
                </div>
                <div className="border border-black/8 bg-white px-3 py-3 text-[11px] text-neutral-600">
                  <p className="text-[9px] tracking-[0.16em] text-neutral-500">CHECKOUT NOTE</p>
                  <p className="mt-2 text-neutral-900">Taxes and final promo validation happen in the next step.</p>
                </div>
              </div>
              <div className="mt-6 space-y-4 border-b border-black/8 pb-5 text-sm">
                <div>
                  <p className="mb-2 text-[10px] tracking-[0.16em] text-neutral-500">SUGGESTED COUPONS</p>
                  <div className="flex flex-wrap gap-2">
                    {couponSuggestions.map((coupon) => (
                      <button
                        key={coupon}
                        type="button"
                        className="rounded-full border border-black/10 bg-[#fcf7f0] px-3 py-1.5 text-[10px] tracking-[0.14em] text-neutral-700 transition-colors hover:border-neutral-900"
                      >
                        {coupon}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="text-neutral-900">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span className="text-neutral-900">{totalPrice >= 100 ? "FREE" : "$10.00"}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Tax</span>
                  <span className="text-neutral-900">Calculated at checkout</span>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[12px] tracking-[0.18em] text-neutral-500">ESTIMATED TOTAL</span>
                <span className="text-[18px] tracking-[0.08em] text-neutral-900">${estimatedTotal.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                className="mt-6 block w-full bg-neutral-900 py-3.5 text-center text-[11px] tracking-[0.22em] text-white transition-colors hover:bg-neutral-800"
              >
                PROCEED TO CHECKOUT
              </Link>
              <Link to="/" className="mt-4 block text-center text-[11px] tracking-[0.16em] text-neutral-500 underline underline-offset-4">
                CONTINUE SHOPPING
              </Link>
              <div className="mt-5 hidden grid-cols-2 gap-2 border-t border-black/8 pt-4 md:grid">
                {["Secure checkout", "Easy returns", "Fast dispatch", "Style support"].map((item) => (
                  <div key={item} className="border border-black/8 bg-white px-2 py-2 text-center text-[9px] tracking-[0.12em] text-neutral-600">
                    {item.toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {undoItem && (
        <div className="fixed bottom-[136px] left-3 right-3 z-40 border border-black/10 bg-white p-3 shadow-[0_10px_25px_rgba(17,15,12,0.14)] md:bottom-6 md:left-auto md:right-6 md:w-[340px]">
          <p className="text-[12px] text-neutral-700">
            Removed <span className="text-neutral-900">{undoItem.name}</span>
          </p>
          <button
            type="button"
            onClick={restoreRemovedItem}
            className="mt-2 text-[10px] tracking-[0.16em] text-[#aa655c] underline underline-offset-4"
          >
            UNDO
          </button>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+60px)] z-30 border-t border-black/8 bg-[rgba(255,252,248,0.98)] px-3 py-3 shadow-[0_-8px_24px_rgba(17,15,12,0.08)] md:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5">
          <div>
            <p className="text-[9px] tracking-[0.16em] text-neutral-500">TOTAL</p>
            <p className="font-serif text-[1.45rem] text-neutral-900">${estimatedTotal.toFixed(2)}</p>
          </div>
          <Link
            to="/checkout"
            className="min-w-[148px] bg-neutral-900 px-3 py-3 text-center text-[10px] tracking-[0.2em] text-white sm:min-w-[162px]"
          >
            CHECKOUT
          </Link>
        </div>
      </div>
    </div>
  )
}

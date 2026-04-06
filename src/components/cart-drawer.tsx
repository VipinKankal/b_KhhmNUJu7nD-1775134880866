"use client"

import { Link } from "react-router-dom"
import { Minus, Plus, ShoppingBag, X } from "lucide-react"
import { toast } from "sonner"
import { useCart } from "context/cart-context"
import { products } from "data/products"
import { FreeShippingProgress } from "components/free-shipping-progress"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "components/ui/sheet"

export function CartDrawer() {
  const { items, totalItems, totalPrice, isCartDrawerOpen, closeCartDrawer, removeItem, updateQuantity, addItem } = useCart()
  const cartProductIds = new Set(items.map((item) => item.id.split("-")[0]))
  const recommendations = products.filter((product) => !cartProductIds.has(product.id)).slice(0, 2)

  const handleQuickAdd = (productId: string) => {
    const product = products.find((item) => item.id === productId)
    if (!product) return

    const defaultSize = product.sizes[0] || "M"
    const defaultColor = product.colors[0]?.name || "Default"
    addItem({
      id: `${product.id}-${defaultSize}-${defaultColor}`,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      size: defaultSize,
      color: defaultColor,
    })
    toast.success("Added to bag")
  }

  return (
    <Sheet open={isCartDrawerOpen} onOpenChange={(open) => (open ? null : closeCartDrawer())}>
      <SheetContent className="w-full border-l border-neutral-200 bg-white p-0 sm:max-w-[420px]">
        <SheetHeader className="border-b border-neutral-200 px-6 py-4">
          <SheetTitle className="text-[12px] tracking-[0.1em] font-bold text-neutral-900">SHOPPING BAG ({totalItems})</SheetTitle>
        </SheetHeader>

        <div className="flex h-full flex-col">
          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <ShoppingBag size={40} className="mb-4 text-neutral-300" />
              <p className="text-sm font-semibold text-neutral-700">Your bag is empty</p>
            </div>
          ) : (
            <>
              <div className="border-b border-neutral-200 px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-neutral-500">SUBTOTAL</p>
                    <p className="mt-1 font-serif text-[1.5rem] text-neutral-900">${totalPrice.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] tracking-[0.18em] text-neutral-500">ETA</p>
                    <p className="mt-1 text-[12px] text-neutral-700">
                      {totalPrice >= 100 ? "Free shipping, 4-7 days" : "Ships in 4-7 days"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 pt-4">
                <FreeShippingProgress total={totalPrice} />
              </div>

              <div className="flex-1 space-y-3.5 overflow-y-auto px-5 py-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 border-b border-black/8 pb-4">
                    <div className="h-24 w-20 overflow-hidden bg-neutral-100">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-[13px] leading-5 text-neutral-800">{item.name}</p>
                      <p className="mt-1 text-[11px] text-neutral-500">
                        {item.size ? `Size ${item.size}` : ""}
                        {item.size && item.color ? " - " : ""}
                        {item.color ? item.color : ""}
                      </p>
                      <p className="mt-1 text-[11px] tracking-[0.1em] text-neutral-700">${item.price.toFixed(2)}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center border border-black/10">
                          <button type="button" className="p-1.5" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                            <span className="sr-only">{`Decrease quantity for ${item.name}`}</span>
                            <Minus size={14} />
                          </button>
                          <span className="w-7 text-center text-xs">{item.quantity}</span>
                          <button type="button" className="p-1.5" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            <span className="sr-only">{`Increase quantity for ${item.name}`}</span>
                            <Plus size={14} />
                          </button>
                        </div>
                        <button type="button" className="p-1.5 text-neutral-500 hover:text-neutral-800" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name} from bag`}>
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {recommendations.length > 0 && (
                  <div className="border-t border-black/8 pt-4">
                    <p className="mb-3 text-[10px] tracking-[0.18em] text-neutral-600">PAIR WITH</p>
                    <div className="space-y-3">
                      {recommendations.map((product) => (
                        <div key={product.id} className="flex gap-3 border border-black/8 bg-white p-2.5">
                          <div className="h-16 w-14 overflow-hidden bg-neutral-100">
                            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 text-[11px] leading-5 text-neutral-700">{product.name}</p>
                            <p className="mt-1 text-[10px] tracking-[0.08em] text-neutral-600">${product.price.toFixed(2)}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product.id)}
                            aria-label={`Add ${product.name} to bag`}
                            className="self-start border border-black/15 px-2.5 py-1 text-[9px] tracking-[0.14em] text-neutral-700"
                          >
                            ADD
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-black/8 px-5 py-4">
                <div className="mb-3 flex items-center justify-between text-[13px]">
                  <span className="text-neutral-600">Subtotal</span>
                  <span className="text-neutral-900">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/cart"
                    onClick={closeCartDrawer}
                    className="min-h-10 border border-black/20 px-3 py-2 text-center text-[10px] tracking-[0.14em] text-neutral-700"
                  >
                    VIEW BAG
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeCartDrawer}
                    className="min-h-10 bg-neutral-900 px-3 py-2 text-center text-[10px] tracking-[0.14em] text-white"
                  >
                    CHECKOUT
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}

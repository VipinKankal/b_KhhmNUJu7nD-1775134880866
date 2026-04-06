"use client"

import { Link, useSearchParams } from "react-router-dom"
import { CheckCircle2, ChevronLeft } from "lucide-react"

export function OrderSuccessPage() {
  const [searchParams] = useSearchParams()
  const total = searchParams.get("total") ?? "0.00"
  const payment = (searchParams.get("payment") ?? "card").toUpperCase()
  const shipping = (searchParams.get("shipping") ?? "standard").toUpperCase()
  const promo = searchParams.get("promo") ?? "None"
  const invoice = searchParams.get("invoice") === "email" ? "Email only" : "Standard"
  const shippingLabel = shipping === "EXPRESS" ? "1-2 business days" : "4-7 business days"

  return (
    <div className="min-h-screen bg-[#fbf8f3] px-4 py-8 md:px-8 md:py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/checkout"
          className="mb-5 inline-flex items-center gap-2 text-[10px] tracking-[0.16em] text-neutral-500 hover:text-neutral-900"
        >
          <ChevronLeft size={16} />
          BACK TO CHECKOUT
        </Link>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_0.9fr] lg:gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:gap-10">
          <div className="border border-black/8 bg-white p-5 md:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center border border-black/8 bg-[#fcf7f0] text-[#aa655c]">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] text-neutral-500">ORDER CONFIRMED</p>
                <h1 className="mt-2 font-serif text-[1.9rem] tracking-[-0.03em] text-neutral-900 md:text-[2.35rem]">
                  Thank you for your order.
                </h1>
                <p className="mt-3 max-w-2xl text-[13px] leading-6 text-neutral-600">
                  Your Dearest checkout is complete. We kept the same flat structure here so your payment, shipping,
                  and next steps are easy to scan.
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-2 border border-black/8 bg-[#fcf7f0] p-2.5 text-center text-[9px] tracking-[0.14em] text-neutral-500 sm:grid-cols-3">
              <div className="border border-black/8 bg-white px-2 py-1.5 text-neutral-900">1. REVIEW</div>
              <div className="border border-black/8 bg-white px-2 py-1.5 text-neutral-900">2. PAYMENT</div>
              <div className="border border-neutral-900 bg-neutral-900 px-2 py-1.5 text-white">3. SUCCESS</div>
            </div>

            <div className="mt-7 border-t border-black/8 pt-6">
              <p className="text-[10px] tracking-[0.16em] text-neutral-500">ORDER TIMELINE</p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {[
                  { step: "01", title: "Order placed", copy: "Your order was received successfully." },
                  { step: "02", title: "Payment confirmed", copy: `${payment} payment has been recorded.` },
                  { step: "03", title: "Dispatch in progress", copy: `${shippingLabel} delivery window estimated.` },
                ].map((item) => (
                  <div key={item.step} className="border border-black/8 bg-[#fcfaf7] p-4">
                    <p className="text-[9px] tracking-[0.18em] text-neutral-500">{item.step}</p>
                    <p className="mt-2 text-[13px] text-neutral-900">{item.title}</p>
                    <p className="mt-2 text-[12px] leading-5 text-neutral-600">{item.copy}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 border-t border-black/8 pt-6">
              <p className="text-[10px] tracking-[0.16em] text-neutral-500">DELIVERY + INVOICE</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="border border-black/8 bg-[#fcf7f0] p-4">
                  <p className="text-[10px] tracking-[0.16em] text-neutral-500">SHIPPING WINDOW</p>
                  <p className="mt-2 text-[13px] text-neutral-900">{shippingLabel}</p>
                  <p className="mt-2 text-[12px] leading-5 text-neutral-600">
                    We will share tracking details as soon as the package moves.
                  </p>
                </div>
                <div className="border border-black/8 bg-white p-4">
                  <p className="text-[10px] tracking-[0.16em] text-neutral-500">INVOICE PREFERENCE</p>
                  <p className="mt-2 text-[13px] text-neutral-900">{invoice}</p>
                  <button
                    type="button"
                    className="mt-4 border border-black/8 px-4 py-2.5 text-[10px] tracking-[0.16em] text-neutral-700 transition-colors hover:border-neutral-900"
                  >
                    DOWNLOAD INVOICE
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-[132px] lg:self-start">
            <div className="border border-black/8 bg-white p-5 md:p-6">
              <h2 className="font-serif text-[1.8rem] tracking-[-0.03em] text-neutral-900">Order Summary</h2>

              <div className="mt-6 space-y-3 text-[13px]">
                <div className="flex justify-between text-neutral-600">
                  <span>Order total</span>
                  <span className="text-neutral-900">${total}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Payment</span>
                  <span className="text-neutral-900">{payment}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span className="text-neutral-900">{shipping}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery ETA</span>
                  <span className="text-neutral-900">{shippingLabel}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Promo</span>
                  <span className="text-neutral-900">{promo}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Invoice</span>
                  <span className="text-neutral-900">{invoice}</span>
                </div>
              </div>

              <div className="mt-5 border-t border-black/8 pt-4">
                <div className="flex justify-between">
                  <span className="text-[11px] tracking-[0.16em] text-neutral-500">TOTAL PAID</span>
                  <span className="text-[16px] tracking-[0.08em] text-neutral-900">${total}</span>
                </div>
              </div>

              <div className="mt-6 border border-black/8 bg-[#fbf8f3] p-4 text-[12px] text-neutral-600">
                <p className="leading-6">
                  A confirmation summary has been prepared in the same checkout rhythm, so review and post-order steps
                  stay consistent.
                </p>
              </div>

              <div className="mt-6 grid gap-3">
                <Link
                  to="/new-arrivals"
                  className="bg-neutral-900 py-3 text-center text-[10px] tracking-[0.18em] text-white transition-colors hover:bg-neutral-800"
                >
                  SHOP NEW ARRIVALS
                </Link>
                <Link
                  to="/account"
                  className="border border-black/8 py-3 text-center text-[10px] tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-900"
                >
                  VIEW ACCOUNT
                </Link>
                <Link
                  to="/women"
                  className="border border-black/8 py-3 text-center text-[10px] tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-900"
                >
                  CONTINUE SHOPPING
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

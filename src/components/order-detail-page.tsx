"use client"

import { Link, useParams } from "react-router-dom"

const orderMap = {
  "DR-2026-041": {
    id: "DR-2026-041",
    status: "Delivered",
    total: "$128.00",
    date: "April 1, 2026",
    eta: "Delivered on April 4, 2026",
    steps: ["Order placed", "Packed", "Shipped", "Delivered"],
    currentStep: 3,
    trackingCode: "DE-TRACK-204812",
    payment: "Card",
    paymentStatus: "Paid",
    subtotal: "$128.00",
    shipping: "$0.00",
    tax: "$0.00",
    discount: "$0.00",
    placedAt: "April 1, 2026 - 09:42 AM",
    packedAt: "April 2, 2026 - 11:15 AM",
    shippedAt: "April 3, 2026 - 03:20 PM",
    deliveredAt: "April 4, 2026 - 01:05 PM",
    shippingAddress: {
      name: "Dearest Member",
      lines: ["221B Spring Market Street", "Apartment 4C", "Brooklyn, NY 11201", "United States"],
    },
    billingAddress: {
      name: "Dearest Member",
      lines: ["221B Spring Market Street", "Apartment 4C", "Brooklyn, NY 11201", "United States"],
    },
    items: [
      { name: "Cambell Jacket (2colors)", size: "M", qty: 1, price: "$89.00", image: "/placeholder.jpg" },
      { name: "Seren Tee (3colors)", size: "M", qty: 1, price: "$39.00", image: "/placeholder.jpg" },
    ],
  },
  "DR-2026-018": {
    id: "DR-2026-018",
    status: "In Transit",
    total: "$92.00",
    date: "March 26, 2026",
    eta: "Estimated delivery April 6, 2026",
    steps: ["Order placed", "Packed", "Shipped", "Out for delivery"],
    currentStep: 2,
    trackingCode: "DE-TRACK-198422",
    payment: "COD",
    paymentStatus: "Pending",
    subtotal: "$92.00",
    shipping: "$0.00",
    tax: "$0.00",
    discount: "$0.00",
    placedAt: "March 26, 2026 - 08:11 AM",
    packedAt: "March 27, 2026 - 04:40 PM",
    shippedAt: "March 28, 2026 - 10:20 AM",
    deliveredAt: "Pending",
    shippingAddress: {
      name: "Dearest Member",
      lines: ["221B Spring Market Street", "Apartment 4C", "Brooklyn, NY 11201", "United States"],
    },
    billingAddress: {
      name: "Dearest Member",
      lines: ["221B Spring Market Street", "Apartment 4C", "Brooklyn, NY 11201", "United States"],
    },
    items: [
      { name: "Classic Oxford Shirt", size: "L", qty: 1, price: "$68.00", image: "/placeholder.jpg" },
      { name: "Cotton Polo Shirt", size: "L", qty: 1, price: "$24.00", image: "/placeholder.jpg" },
    ],
  },
} as const

export function OrderDetailPage() {
  const params = useParams<{ id: string }>()
  const order = orderMap[params.id as keyof typeof orderMap]
  const statusTone =
    order?.status === "Delivered"
      ? "border-neutral-900 bg-white text-neutral-900"
      : "border-[#d8c8b8] bg-[#fff8f1] text-neutral-700"
  const paymentTone = "border-black/10 bg-white text-neutral-700"

  if (!order) {
    return (
      <div className="min-h-[60vh] bg-[#fbf8f3] px-4 py-20">
        <div className="mx-auto max-w-2xl border border-black/8 bg-white px-6 py-16 text-center">
          <h1 className="font-serif text-4xl tracking-[-0.03em] text-neutral-900">Order not found</h1>
          <p className="mt-4 text-sm leading-7 text-neutral-600">This mock order detail page could not find that order id.</p>
          <Link to="/account" className="mt-8 inline-block bg-neutral-900 px-6 py-3 text-[11px] tracking-[0.18em] text-white">
            BACK TO ACCOUNT
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#fbf8f3] px-4 py-8 md:px-8 md:py-12 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Link to="/account" className="text-[11px] tracking-[0.18em] text-neutral-500 underline underline-offset-4">
          BACK TO ACCOUNT
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="border border-black/8 bg-white p-6 md:p-7">
            <p className="text-[11px] tracking-[0.24em] text-neutral-500">ORDER DETAILS</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <h1 className="font-serif text-4xl tracking-[-0.03em] text-neutral-900">{order.id}</h1>
              <span className={`inline-flex border px-2.5 py-1 text-[10px] tracking-[0.14em] ${statusTone}`}>{order.status.toUpperCase()}</span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-[11px] tracking-[0.18em] text-neutral-500">STATUS</p>
                <p className="mt-2 text-sm text-neutral-900">{order.status}</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] text-neutral-500">PLACED</p>
                <p className="mt-2 text-sm text-neutral-900">{order.date}</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] text-neutral-500">TOTAL</p>
                <p className="mt-2 text-sm tracking-[0.08em] text-neutral-900">{order.total}</p>
              </div>
            </div>

            <div className="mt-8 border-t border-black/8 pt-6">
              <p className="text-[11px] tracking-[0.22em] text-neutral-500">TRACKING</p>
              <p className="mt-3 text-sm text-neutral-700">{order.eta}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-4">
                {order.steps.map((step, index) => (
                  <div key={step}>
                    <div className={`h-1.5 w-full ${index <= order.currentStep ? "bg-neutral-900" : "bg-[#e5dbce]"}`} />
                    <p className={`mt-2 text-[11px] tracking-[0.16em] ${index <= order.currentStep ? "text-neutral-900" : "text-neutral-500"}`}>
                      {step.toUpperCase()}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-2 text-[11px] text-neutral-600 md:grid-cols-2">
                <p>Placed: {order.placedAt}</p>
                <p>Packed: {order.packedAt}</p>
                <p>Shipped: {order.shippedAt}</p>
                <p>Delivered: {order.deliveredAt}</p>
              </div>
            </div>

            <div className="mt-8 border-t border-black/8 pt-6">
              <div className="border border-black/8 bg-[#fcf7f0] p-4">
                <p className="text-[10px] tracking-[0.18em] text-neutral-500">SHIPMENT PACKAGE</p>
                <p className="mt-2 text-[13px] text-neutral-900">Tracking ID: {order.trackingCode}</p>
                <p className="mt-1 text-[12px] text-neutral-600">Payment method: {order.payment}</p>
                <p className="mt-1 text-[12px] text-neutral-600">Carrier note: signature not required for this mock shipment.</p>
              </div>
            </div>

            <div className="mt-8 border-t border-black/8 pt-6">
              <p className="text-[11px] tracking-[0.22em] text-neutral-500">ORDER SUMMARY</p>
              <div className="mt-4 border border-black/8 bg-[#fcf7f0] p-4">
                <div className="space-y-2 text-[13px] text-neutral-700">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>{order.subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Shipping</span>
                    <span>{order.shipping}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tax</span>
                    <span>{order.tax}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Discount</span>
                    <span>{order.discount}</span>
                  </div>
                </div>
                <div className="mt-3 border-t border-black/10 pt-3">
                  <div className="flex items-center justify-between text-sm text-neutral-900">
                    <span>Total</span>
                    <span>{order.total}</span>
                  </div>
                  <div className={`mt-2 inline-flex border px-2.5 py-1 text-[10px] tracking-[0.14em] ${paymentTone}`}>
                    PAYMENT {order.paymentStatus.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-black/8 bg-white p-6 md:p-7">
            <p className="text-[11px] tracking-[0.22em] text-neutral-500">ITEMS IN THIS ORDER</p>
            <div className="mt-6 space-y-4">
              {order.items.map((item) => (
                <article key={item.name} className="flex items-center justify-between gap-3 border border-black/8 bg-[#fcf7f0] p-4">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="h-16 w-16 border border-black/8 object-cover" />
                    <div>
                      <p className="text-sm text-neutral-900">{item.name}</p>
                      <p className="mt-2 text-[11px] text-neutral-500">Size {item.size} - Qty {item.qty}</p>
                    </div>
                  </div>
                  <p className="text-sm tracking-[0.08em] text-neutral-900">{item.price}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 border-t border-black/8 pt-6">
              <p className="text-[11px] tracking-[0.22em] text-neutral-500">ADDRESSES</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <article className="border border-black/8 bg-[#fcf7f0] p-4">
                  <p className="text-[10px] tracking-[0.16em] text-neutral-500">SHIPPING ADDRESS</p>
                  <p className="mt-2 text-[13px] text-neutral-900">{order.shippingAddress.name}</p>
                  {order.shippingAddress.lines.map((line) => (
                    <p key={`shipping-${line}`} className="mt-1 text-[12px] text-neutral-600">
                      {line}
                    </p>
                  ))}
                </article>
                <article className="border border-black/8 bg-[#fcf7f0] p-4">
                  <p className="text-[10px] tracking-[0.16em] text-neutral-500">BILLING ADDRESS</p>
                  <p className="mt-2 text-[13px] text-neutral-900">{order.billingAddress.name}</p>
                  {order.billingAddress.lines.map((line) => (
                    <p key={`billing-${line}`} className="mt-1 text-[12px] text-neutral-600">
                      {line}
                    </p>
                  ))}
                </article>
              </div>
            </div>

            <div className="mt-8 border-t border-black/8 pt-6">
              <p className="text-[11px] tracking-[0.22em] text-neutral-500">NEED HELP?</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className="border border-black/10 bg-[#fcf7f0] px-3 py-2 text-[10px] tracking-[0.14em] text-neutral-700">
                  CHAT SUPPORT
                </button>
                <button type="button" className="border border-black/10 bg-[#fcf7f0] px-3 py-2 text-[10px] tracking-[0.14em] text-neutral-700">
                  CALL SUPPORT
                </button>
                <button type="button" className="border border-black/10 bg-[#fcf7f0] px-3 py-2 text-[10px] tracking-[0.14em] text-neutral-700">
                  EMAIL SUPPORT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

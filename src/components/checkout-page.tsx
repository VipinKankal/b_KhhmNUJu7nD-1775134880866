"use client"

import { Link, useNavigate } from "react-router-dom"
import { useMemo, useState } from "react"
import { ChevronLeft, CreditCard, Lock, Smartphone, Tag, Truck } from "lucide-react"
import { toast } from "sonner"
import { useCart } from "context/cart-context"

type PaymentMethod = "card" | "upi" | "cod"
type ShippingMethod = "standard" | "express"

type FormData = {
  email: string
  firstName: string
  lastName: string
  address: string
  apartment: string
  city: string
  country: string
  state: string
  zipCode: string
  phone: string
  cardNumber: string
  expiryDate: string
  cvv: string
  cardName: string
}

type Errors = Partial<Record<keyof FormData | "upiId", string>>

const initialFormData: FormData = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  apartment: "",
  city: "",
  country: "United States",
  state: "",
  zipCode: "",
  phone: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  cardName: "",
}

const steps = ["Contact", "Shipping", "Payment", "Review"]

export function CheckoutPage() {
  const navigate = useNavigate()
  const { items, totalPrice, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [promoCode, setPromoCode] = useState("")
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null)
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("standard")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card")
  const [upiId, setUpiId] = useState("")
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [touched, setTouched] = useState<Partial<Record<keyof FormData | "upiId", boolean>>>({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [invoiceEmailOnly, setInvoiceEmailOnly] = useState(true)
  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])
  const deliveryWindow = shippingMethod === "express" ? "Arrives in 1-2 business days" : "Arrives in 4-7 business days"
  const stepSummary = [
    formData.email || "Add contact details",
    formData.city ? `${formData.city}, ${formData.state || formData.country}` : "Add shipping address",
    paymentMethod === "card" ? "Card payment selected" : paymentMethod === "upi" ? "UPI payment selected" : "Cash on delivery selected",
    acceptTerms ? "Ready to place order" : "Review and accept terms",
  ]

  const promoDiscount = appliedPromo ? totalPrice * appliedPromo.discount : 0
  const shippingCost = shippingMethod === "express" ? 18 : totalPrice >= 100 ? 0 : 10
  const tax = totalPrice * 0.08
  const finalTotal = totalPrice - promoDiscount + shippingCost + tax

  const validateField = (name: keyof FormData | "upiId", value?: string): string => {
    const nextValue = value ?? (name === "upiId" ? upiId : formData[name as keyof FormData])

    switch (name) {
      case "email":
        return /\S+@\S+\.\S+/.test(nextValue) ? "" : "Enter a valid email address."
      case "firstName":
      case "lastName":
      case "city":
      case "state":
      case "address":
        return nextValue.trim().length >= 2 ? "" : "This field is required."
      case "zipCode":
        return nextValue.trim().length >= 4 ? "": "Enter a valid postal code."
      case "phone":
        return nextValue.replace(/\D/g, "").length >= 10 ? "" : "Enter a valid phone number."
      case "cardNumber":
        if (paymentMethod !== "card") return ""
        return nextValue.replace(/\s/g, "").length >= 12 ? "" : "Enter a valid card number."
      case "cardName":
        if (paymentMethod !== "card") return ""
        return nextValue.trim().length >= 2 ? "" : "Enter the cardholder name."
      case "expiryDate":
        if (paymentMethod !== "card") return ""
        return /^(0[1-9]|1[0-2])\s?\/\s?\d{2}$/.test(nextValue) ? "" : "Use MM / YY format."
      case "cvv":
        if (paymentMethod !== "card") return ""
        return /^\d{3,4}$/.test(nextValue.trim()) ? "" : "Enter a valid CVV."
      case "upiId":
        if (paymentMethod !== "upi") return ""
        return /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(nextValue.trim()) ? "" : "Use a valid UPI ID like name@upi."
      default:
        return ""
    }
  }

  const errors = useMemo<Errors>(() => {
    const nextErrors: Errors = {}
    const requiredFields: Array<keyof FormData> = [
      "email",
      "firstName",
      "lastName",
      "address",
      "city",
      "state",
      "zipCode",
      "phone",
    ]

    requiredFields.forEach((field) => {
      const message = validateField(field)
      if (message) nextErrors[field] = message
    })

    if (paymentMethod === "card") {
      ;(["cardNumber", "cardName", "expiryDate", "cvv"] as Array<keyof FormData>).forEach((field) => {
        const message = validateField(field)
        if (message) nextErrors[field] = message
      })
    }

    if (paymentMethod === "upi") {
      const message = validateField("upiId")
      if (message) nextErrors.upiId = message
    }

    return nextErrors
  }, [formData, paymentMethod, upiId])

  const contactComplete = !errors.email
  const shippingComplete =
    !errors.firstName && !errors.lastName && !errors.address && !errors.city && !errors.state && !errors.zipCode && !errors.phone
  const paymentComplete = paymentMethod === "cod" ? true : paymentMethod === "upi" ? !errors.upiId : !errors.cardNumber && !errors.cardName && !errors.expiryDate && !errors.cvv
  const currentStep = !contactComplete ? 0 : !shippingComplete ? 1 : !paymentComplete ? 2 : 3

  const shouldShowError = (field: keyof FormData | "upiId") => Boolean((submitAttempted || touched[field]) && errors[field])

  const markTouched = (field: keyof FormData | "upiId") => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const applyPromoCode = () => {
    const normalized = promoCode.trim().toUpperCase()

    if (!normalized) {
      toast.error("Enter a promo code")
      return
    }

    if (normalized === "DEAREST10") {
      setAppliedPromo({ code: normalized, discount: 0.1 })
      toast.success("Promo applied")
      return
    }

    if (normalized === "SOFTSHIP") {
      setAppliedPromo({ code: normalized, discount: 0.05 })
      toast.success("Promo applied")
      return
    }

    setAppliedPromo(null)
    toast.error("Invalid promo code")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)

    if (Object.keys(errors).length > 0) {
      toast.error("Please review the highlighted fields.")
      return
    }

    if (!acceptTerms) {
      toast.error("Please accept the checkout terms.")
      return
    }

    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 1800))
    toast.success("Order placed")
    clearCart()
    navigate(
      `/checkout/success?total=${finalTotal.toFixed(2)}&payment=${paymentMethod}&shipping=${shippingMethod}${appliedPromo ? `&promo=${appliedPromo.code}` : ""}${invoiceEmailOnly ? "&invoice=email" : ""}`,
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    let nextValue = value

    if (name === "cardNumber") {
      nextValue = value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim()
    }

    if (name === "expiryDate") {
      const digits = value.replace(/\D/g, "").slice(0, 4)
      nextValue = digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits
    }

    if (name === "cvv") {
      nextValue = value.replace(/\D/g, "").slice(0, 4)
    }

    setFormData((prev) => ({ ...prev, [name]: nextValue }))
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[62vh] bg-[#fbf8f3] px-4 py-20">
        <div className="mx-auto max-w-2xl border border-black/8 bg-white px-6 py-16 text-center">
          <h2 className="font-serif text-4xl tracking-[-0.03em] text-neutral-900">Your bag is empty</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-500">Add products before moving to checkout.</p>
          <Link
            to="/"
            className="mt-8 inline-block bg-neutral-900 px-8 py-3 text-[11px] tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#fbf8f3] px-4 py-6 md:px-8 md:py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/cart"
          className="mb-5 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-neutral-500 hover:text-neutral-900 md:mb-6 md:text-[11px]"
        >
          <ChevronLeft size={16} />
          BACK TO BAG
        </Link>

        <div className="ambient-panel mb-5 grid grid-cols-2 gap-px border border-black/8 bg-black/8 md:grid-cols-4">
          {steps.map((step, index) => {
            const isActive = currentStep === index
            const isComplete = currentStep > index || (index === 3 && contactComplete && shippingComplete && paymentComplete)

            return (
              <div key={step} className={`hover-lift-soft px-3 py-2.5 ${isActive ? "bg-[#fcf7f0]" : "bg-white"}`}>
                <p className="text-[9px] tracking-[0.16em] text-neutral-500">{`0${index + 1}`}</p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className={`text-[11px] ${isActive || isComplete ? "text-neutral-900" : "text-neutral-500"}`}>{step}</span>
                  <span className={`h-px w-4 ${isComplete ? "bg-neutral-900" : isActive ? "bg-[#aa655c]" : "bg-neutral-300"}`} />
                </div>
                <p className="mt-2 text-[10px] leading-4 text-neutral-500">{stepSummary[index]}</p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_0.9fr] lg:gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:gap-10">
          <div className="ambient-panel border border-black/8 bg-white p-5 shadow-[0_14px_36px_rgba(17,15,12,0.05)] md:p-7">
            <p className="text-[10px] tracking-[0.24em] text-neutral-500">SECURE CHECKOUT</p>
            <h1 className="mt-2 font-serif text-[2rem] tracking-[-0.03em] text-neutral-900 md:text-[2.7rem]">
              Complete your order.
            </h1>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              <div className="hover-lift-soft border border-black/8 bg-[#fcfaf7] px-3 py-3 text-center">
                <p className="text-[8px] tracking-[0.18em] text-neutral-500">ORDER SIZE</p>
                <p className="mt-1 text-[12px] text-neutral-900">{itemCount} unit(s)</p>
              </div>
              <div className="hover-lift-soft border border-black/8 bg-[#fcfaf7] px-3 py-3 text-center">
                <p className="text-[8px] tracking-[0.18em] text-neutral-500">DELIVERY</p>
                <p className="mt-1 text-[12px] text-neutral-900">{shippingMethod === "express" ? "Express" : "Standard"}</p>
              </div>
              <div className="hover-lift-soft border border-black/8 bg-[#fcfaf7] px-3 py-3 text-center">
                <p className="text-[8px] tracking-[0.18em] text-neutral-500">CHECKOUT</p>
                <p className="mt-1 text-[12px] text-neutral-900">Encrypted</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-7">
              <div>
                <h2 className="mb-3 text-[10px] tracking-[0.2em] text-neutral-500">CONTACT INFORMATION</h2>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={() => markTouched("email")}
                  required
                  className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("email") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                />
                {shouldShowError("email") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.email}</p>}
              </div>

              <div>
                <h2 className="mb-3 text-[10px] tracking-[0.2em] text-neutral-500">SHIPPING ADDRESS</h2>
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First name"
                        value={formData.firstName}
                        onChange={handleChange}
                        onBlur={() => markTouched("firstName")}
                        required
                        className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("firstName") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                      />
                      {shouldShowError("firstName") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.firstName}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        onBlur={() => markTouched("lastName")}
                        required
                        className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("lastName") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                      />
                      {shouldShowError("lastName") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      name="address"
                      placeholder="Address"
                      value={formData.address}
                      onChange={handleChange}
                      onBlur={() => markTouched("address")}
                      required
                      className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("address") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                    />
                    {shouldShowError("address") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.address}</p>}
                  </div>

                  <input
                    type="text"
                    name="apartment"
                    placeholder="Apartment, suite, etc. (optional)"
                    value={formData.apartment}
                    onChange={handleChange}
                    className="h-11 w-full border border-black/8 px-4 text-[13px] focus:border-neutral-900 focus:outline-none"
                  />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleChange}
                        onBlur={() => markTouched("city")}
                        required
                        className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("city") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                      />
                      {shouldShowError("city") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.city}</p>}
                    </div>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="h-11 border border-black/8 bg-white px-4 text-[13px] focus:border-neutral-900 focus:outline-none"
                    >
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                      <option>Australia</option>
                    </select>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <input
                        type="text"
                        name="state"
                        placeholder="State / Province"
                        value={formData.state}
                        onChange={handleChange}
                        onBlur={() => markTouched("state")}
                        required
                        className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("state") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                      />
                      {shouldShowError("state") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.state}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="zipCode"
                        placeholder="ZIP / Postal code"
                        value={formData.zipCode}
                        onChange={handleChange}
                        onBlur={() => markTouched("zipCode")}
                        required
                        className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("zipCode") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                      />
                      {shouldShowError("zipCode") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.zipCode}</p>}
                    </div>
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone (for delivery updates)"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() => markTouched("phone")}
                      required
                      className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("phone") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                    />
                    {shouldShowError("phone") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="mb-3 text-[10px] tracking-[0.2em] text-neutral-500">PROMO CODE</h2>
                <div className="flex flex-col gap-3 md:flex-row">
                  <div className="relative flex-1">
                    <Tag size={14} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      placeholder="Add promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="h-11 w-full border border-black/8 pl-10 pr-4 text-[13px] focus:border-neutral-900 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={applyPromoCode}
                    className="h-11 border border-black/8 px-5 text-[10px] tracking-[0.16em] text-neutral-700 transition-colors hover:border-neutral-900"
                  >
                    APPLY
                  </button>
                </div>
              </div>

              <div>
                <h2 className="mb-3 text-[10px] tracking-[0.2em] text-neutral-500">SHIPPING METHOD</h2>
                <div className="grid gap-3">
                  <button
                    type="button"
                    onClick={() => setShippingMethod("standard")}
                    className={`flex items-center justify-between border px-4 py-3 text-left transition-colors ${
                      shippingMethod === "standard" ? "border-neutral-900 bg-[#fcf7f0]" : "border-black/8 bg-white hover:border-neutral-900"
                    }`}
                  >
                    <div>
                      <p className="text-[10px] tracking-[0.16em] text-neutral-500">STANDARD</p>
                      <p className="mt-2 text-[13px] text-neutral-700">4-7 business days</p>
                    </div>
                    <span className="text-[13px] tracking-[0.08em] text-neutral-900">{totalPrice >= 100 ? "FREE" : "$10.00"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShippingMethod("express")}
                    className={`flex items-center justify-between border px-4 py-3 text-left transition-colors ${
                      shippingMethod === "express" ? "border-neutral-900 bg-[#fcf7f0]" : "border-black/8 bg-white hover:border-neutral-900"
                    }`}
                  >
                    <div>
                      <p className="text-[10px] tracking-[0.16em] text-neutral-500">EXPRESS</p>
                      <p className="mt-2 text-[13px] text-neutral-700">1-2 business days</p>
                    </div>
                    <span className="text-[13px] tracking-[0.08em] text-neutral-900">$18.00</span>
                  </button>
                </div>
              </div>

              <div>
                <h2 className="mb-3 text-[10px] tracking-[0.2em] text-neutral-500">PAYMENT</h2>
                <div className="grid gap-2 md:grid-cols-3">
                  {[
                    { key: "card" as const, label: "CARD", icon: CreditCard },
                    { key: "upi" as const, label: "UPI", icon: Smartphone },
                    { key: "cod" as const, label: "COD", icon: Truck },
                  ].map((method) => {
                    const Icon = method.icon
                    return (
                      <button
                        key={method.key}
                        type="button"
                        onClick={() => setPaymentMethod(method.key)}
                        className={`flex items-center justify-center gap-2 border px-3 py-3 text-[10px] tracking-[0.16em] transition-colors ${
                          paymentMethod === method.key ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600 hover:border-neutral-900"
                        }`}
                      >
                        <Icon size={14} />
                        {method.label}
                      </button>
                    )
                  })}
                </div>

                {paymentMethod === "card" && (
                  <div className="mt-3 space-y-3">
                    <div>
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="Card number"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        onBlur={() => markTouched("cardNumber")}
                        className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("cardNumber") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                      />
                      {shouldShowError("cardNumber") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.cardNumber}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="cardName"
                        placeholder="Name on card"
                        value={formData.cardName}
                        onChange={handleChange}
                        onBlur={() => markTouched("cardName")}
                        className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("cardName") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                      />
                      {shouldShowError("cardName") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.cardName}</p>}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <input
                          type="text"
                          name="expiryDate"
                          placeholder="MM / YY"
                          value={formData.expiryDate}
                          onChange={handleChange}
                          onBlur={() => markTouched("expiryDate")}
                          className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("expiryDate") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                        />
                        {shouldShowError("expiryDate") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.expiryDate}</p>}
                      </div>
                      <div>
                        <input
                          type="text"
                          name="cvv"
                          placeholder="CVV"
                          value={formData.cvv}
                          onChange={handleChange}
                          onBlur={() => markTouched("cvv")}
                          className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("cvv") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                        />
                        {shouldShowError("cvv") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.cvv}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "upi" && (
                  <div className="mt-3">
                    <input
                      type="text"
                      placeholder="UPI ID (example: name@upi)"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      onBlur={() => markTouched("upiId")}
                      className={`h-11 w-full border px-4 text-[13px] focus:outline-none ${shouldShowError("upiId") ? "border-[#aa655c]" : "border-black/8 focus:border-neutral-900"}`}
                    />
                    {shouldShowError("upiId") && <p className="mt-2 text-[11px] text-[#aa655c]">{errors.upiId}</p>}
                  </div>
                )}

                {paymentMethod === "cod" && (
                  <div className="mt-3 border border-black/8 bg-[#fcf7f0] p-4 text-[12px] leading-6 text-neutral-600">
                    Cash on Delivery is available for eligible orders. Payment will be collected when the shipment arrives.
                  </div>
                )}
              </div>

              <div className="ambient-panel space-y-3 border border-black/8 bg-[#fcfaf7] p-4">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(event) => setAcceptTerms(event.target.checked)}
                    className="mt-1 h-4 w-4 border-black/20"
                  />
                  <span className="text-[12px] leading-6 text-neutral-600">
                    I agree to the checkout terms, delivery policy, and payment authorization for this mock storefront.
                  </span>
                </label>
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={invoiceEmailOnly}
                    onChange={(event) => setInvoiceEmailOnly(event.target.checked)}
                    className="mt-1 h-4 w-4 border-black/20"
                  />
                  <span className="text-[12px] leading-6 text-neutral-600">
                    Email me a digital invoice only.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="flex w-full items-center justify-center gap-2 bg-neutral-900 py-3 text-[10px] tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 disabled:bg-neutral-400"
              >
                <Lock size={16} />
                {isProcessing
                  ? "PROCESSING..."
                  : paymentMethod === "cod"
                    ? "PLACE ORDER (COD)"
                    : paymentMethod === "upi"
                      ? "PAY WITH UPI"
                      : `PAY $${finalTotal.toFixed(2)}`}
              </button>
              <div className="grid gap-2 md:grid-cols-3">
                <div className="hover-lift-soft border border-black/8 bg-[#fcfaf7] px-3 py-3 text-center">
                  <p className="text-[8px] tracking-[0.18em] text-neutral-500">ITEMS</p>
                  <p className="mt-1 text-[12px] text-neutral-900">{itemCount} total units</p>
                </div>
                <div className="hover-lift-soft border border-black/8 bg-[#fcfaf7] px-3 py-3 text-center">
                  <p className="text-[8px] tracking-[0.18em] text-neutral-500">DELIVERY</p>
                  <p className="mt-1 text-[12px] text-neutral-900">{deliveryWindow}</p>
                </div>
                <div className="hover-lift-soft border border-black/8 bg-[#fcfaf7] px-3 py-3 text-center">
                  <p className="text-[8px] tracking-[0.18em] text-neutral-500">INVOICE</p>
                  <p className="mt-1 text-[12px] text-neutral-900">{invoiceEmailOnly ? "Email only" : "Standard copy"}</p>
                </div>
              </div>
            </form>
          </div>

          <div className="lg:sticky lg:top-[132px] lg:self-start">
            <div className="ambient-panel border border-black/8 bg-white p-5 shadow-[0_14px_36px_rgba(17,15,12,0.05)] md:p-6">
              <h2 className="font-serif text-[1.8rem] tracking-[-0.03em] text-neutral-900">Order Summary</h2>

              <div className="mt-6 space-y-4 border-b border-black/8 pb-5">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden bg-[#ece7df]">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-700 text-[10px] text-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[13px] text-neutral-900">{item.name}</h3>
                      {item.size && <p className="mt-1 text-[11px] tracking-[0.12em] text-neutral-500">SIZE: {item.size}</p>}
                      {item.color && <p className="mt-1 text-[11px] tracking-[0.12em] text-neutral-500">COLOR: {item.color}</p>}
                    </div>
                    <span className="text-[13px] tracking-[0.08em] text-neutral-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3 text-[13px]">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="text-neutral-900">${totalPrice.toFixed(2)}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-neutral-600">
                    <span>Promo ({appliedPromo.code})</span>
                    <span className="text-[#aa655c]">-${promoDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span className="text-neutral-900">
                    {shippingMethod === "express" ? `$${shippingCost.toFixed(2)}` : shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                {shippingMethod === "standard" && shippingCost === 0 && (
                  <p className="text-[11px] text-neutral-500">Free standard shipping unlocked on this order.</p>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Tax</span>
                  <span className="text-neutral-900">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Payment</span>
                  <span className="text-neutral-900 uppercase">{paymentMethod}</span>
                </div>
              </div>

              <div className="mt-5 border-t border-black/8 pt-4">
                <div className="flex justify-between">
                  <span className="text-[11px] tracking-[0.16em] text-neutral-500">TOTAL</span>
                  <span className="text-[16px] tracking-[0.08em] text-neutral-900">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <div className="hover-lift-soft border border-black/8 bg-[#fcfaf7] p-3 text-[11px] text-neutral-600">
                  <p className="text-[9px] tracking-[0.16em] text-neutral-500">ORDER SNAPSHOT</p>
                  <p className="mt-2 text-neutral-900">{itemCount} units, {shippingMethod} shipping</p>
                </div>
                <div className="hover-lift-soft border border-black/8 bg-[#fcfaf7] p-3 text-[11px] text-neutral-600">
                  <p className="text-[9px] tracking-[0.16em] text-neutral-500">ARRIVAL ESTIMATE</p>
                  <p className="mt-2 text-neutral-900">{deliveryWindow}</p>
                </div>
              </div>

              <div className="mt-6 border border-black/8 bg-[#fbf8f3] p-4 text-[12px] text-neutral-600">
                <p className="flex items-center gap-2">
                  <Lock size={14} />
                  Your payment information is encrypted and secure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

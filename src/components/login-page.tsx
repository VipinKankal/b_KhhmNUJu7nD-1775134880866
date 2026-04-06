"use client"

import { FormEvent, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { useAuth } from "context/auth-context"

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function LoginPage() {
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [debugCode, setDebugCode] = useState("")
  const { sendOtp, verifyOtp } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const nextPath = searchParams.get("next") || "/account"

  const onSendOtp = (event: FormEvent) => {
    event.preventDefault()
    const normalized = email.trim().toLowerCase()
    if (!emailRegex.test(normalized)) {
      toast.error("Enter a valid email address")
      return
    }
    const code = sendOtp(normalized)
    setDebugCode(code)
    setOtpSent(true)
    toast.success("OTP sent")
  }

  const onVerifyOtp = (event: FormEvent) => {
    event.preventDefault()
    if (!/^\d{6}$/.test(otp.trim())) {
      toast.error("Enter a 6-digit OTP")
      return
    }
    const ok = verifyOtp(otp)
    if (!ok) {
      toast.error("Invalid OTP")
      return
    }
    toast.success("Login successful")
    navigate(nextPath, { replace: true })
  }

  return (
    <div className="bg-[#fbf8f3] px-4 py-10 md:px-8 md:py-14 lg:px-12">
      <div className="mx-auto max-w-xl border border-black/8 bg-white p-6 md:p-8">
        <p className="text-[10px] tracking-[0.2em] text-neutral-500">ACCOUNT ACCESS</p>
        <h1 className="mt-2 font-serif text-[2.2rem] tracking-[-0.03em] text-neutral-900">Login with email OTP</h1>
        <p className="mt-3 text-[13px] leading-6 text-neutral-600">
          Sign in to continue to account, wishlist, and orders.
        </p>

        {!otpSent ? (
          <form onSubmit={onSendOtp} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="mb-2 block text-[10px] tracking-[0.16em] text-neutral-500">
                EMAIL
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="h-12 w-full border border-black/10 bg-[#fcfaf7] px-4 text-[13px] text-neutral-800 focus:border-neutral-900 focus:outline-none"
                aria-label="Email address"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-neutral-900 px-4 py-3 text-[10px] tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
            >
              SEND OTP
            </button>
          </form>
        ) : (
          <form onSubmit={onVerifyOtp} className="mt-6 space-y-4">
            <div className="border border-black/8 bg-[#fcf7f0] px-4 py-3 text-[12px] text-neutral-700">
              OTP sent to <span className="text-neutral-900">{email.trim().toLowerCase()}</span>.
              <p className="mt-1 text-[11px] text-neutral-500">Demo OTP: {debugCode}</p>
            </div>
            <div>
              <label htmlFor="otp" className="mb-2 block text-[10px] tracking-[0.16em] text-neutral-500">
                6-DIGIT OTP
              </label>
              <input
                id="otp"
                inputMode="numeric"
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="000000"
                className="h-12 w-full border border-black/10 bg-[#fcfaf7] px-4 text-[13px] text-neutral-800 focus:border-neutral-900 focus:outline-none"
                aria-label="One time password"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-neutral-900 px-4 py-3 text-[10px] tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
            >
              VERIFY & CONTINUE
            </button>
            <button
              type="button"
              onClick={() => {
                setOtpSent(false)
                setOtp("")
                setDebugCode("")
              }}
              className="w-full border border-black/8 px-4 py-3 text-[10px] tracking-[0.16em] text-neutral-700"
            >
              CHANGE EMAIL
            </button>
          </form>
        )}

        <div className="mt-6 border-t border-black/8 pt-4 text-center">
          <Link to="/" className="text-[10px] tracking-[0.16em] text-neutral-500 underline underline-offset-4">
            BACK TO HOME
          </Link>
        </div>
      </div>
    </div>
  )
}

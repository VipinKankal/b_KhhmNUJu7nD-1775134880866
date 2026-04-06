"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"

interface AuthSession {
  email: string
  verifiedAt: string
}

interface AuthContextValue {
  session: AuthSession | null
  isAuthenticated: boolean
  pendingEmail: string | null
  sendOtp: (email: string) => string
  verifyOtp: (otp: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const SESSION_KEY = "dearest_auth_session"
const PENDING_EMAIL_KEY = "dearest_auth_pending_email"
const OTP_KEY = "dearest_auth_otp"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null)
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)

  useEffect(() => {
    try {
      const rawSession = localStorage.getItem(SESSION_KEY)
      const rawPending = localStorage.getItem(PENDING_EMAIL_KEY)
      if (rawSession) setSession(JSON.parse(rawSession) as AuthSession)
      if (rawPending) setPendingEmail(rawPending)
    } catch {
      setSession(null)
      setPendingEmail(null)
    }
  }, [])

  const sendOtp = useCallback((email: string) => {
    const code = String(Math.floor(100000 + Math.random() * 900000))
    const normalized = email.trim().toLowerCase()
    setPendingEmail(normalized)
    try {
      localStorage.setItem(PENDING_EMAIL_KEY, normalized)
      sessionStorage.setItem(OTP_KEY, code)
    } catch {
      // no-op
    }
    return code
  }, [])

  const verifyOtp = useCallback((otp: string) => {
    const expected = sessionStorage.getItem(OTP_KEY)
    if (!expected || expected !== otp.trim() || !pendingEmail) return false

    const nextSession: AuthSession = {
      email: pendingEmail,
      verifiedAt: new Date().toISOString(),
    }
    setSession(nextSession)
    setPendingEmail(null)
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
      localStorage.removeItem(PENDING_EMAIL_KEY)
      sessionStorage.removeItem(OTP_KEY)
    } catch {
      // no-op
    }
    return true
  }, [pendingEmail])

  const logout = useCallback(() => {
    setSession(null)
    setPendingEmail(null)
    try {
      localStorage.removeItem(SESSION_KEY)
      localStorage.removeItem(PENDING_EMAIL_KEY)
      sessionStorage.removeItem(OTP_KEY)
    } catch {
      // no-op
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      isAuthenticated: Boolean(session),
      pendingEmail,
      sendOtp,
      verifyOtp,
      logout,
    }),
    [logout, pendingEmail, sendOtp, session, verifyOtp],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

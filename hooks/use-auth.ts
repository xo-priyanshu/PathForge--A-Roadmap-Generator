"use client"

import { useEffect, useState } from "react"
import { parseToken, getStoredToken, clearStoredToken } from "@/lib/auth"

interface User {
  id: string
  email: string
  fullName?: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check token on mount
    const token = getStoredToken()
    if (token) {
      const decoded = parseToken(token)
      if (decoded) {
        setUser({ id: decoded.userId, email: decoded.email })
        setIsAuthenticated(true)
      } else {
        clearStoredToken()
        setIsAuthenticated(false)
      }
    }
    setLoading(false)
  }, [])

  const logout = () => {
    clearStoredToken()
    setUser(null)
    setIsAuthenticated(false)
    window.location.href = "/"
  }

  return {
    user,
    loading,
    isAuthenticated,
    logout,
  }
}

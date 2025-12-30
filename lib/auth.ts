export interface AuthToken {
  userId: string
  email: string
}

export function parseToken(token: string): AuthToken | null {
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString("utf-8"))
    return decoded
  } catch {
    return null
  }
}

export function getStoredToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token")
  }
  return null
}

export function setStoredToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("token", token)
  }
}

export function clearStoredToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token")
  }
}

export function isAuthenticated(): boolean {
  const token = getStoredToken()
  if (!token) return false
  return parseToken(token) !== null
}

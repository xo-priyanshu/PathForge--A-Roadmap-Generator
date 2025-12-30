import { type NextRequest, NextResponse } from "next/server"

// Mock user storage (replace with real database in production)
const users: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 })
    }

    // Find user (mock)
    const user = users.find((u) => u.email === email && u.password === password)
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Generate mock JWT token
    const token = Buffer.from(JSON.stringify({ userId: user.id, email })).toString("base64")

    return NextResponse.json({
      token,
      user: { id: user.id, email, fullName: user.fullName },
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

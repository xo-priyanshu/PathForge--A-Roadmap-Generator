import { type NextRequest, NextResponse } from "next/server"

// Mock user storage (replace with real database in production)
const users: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { email, password, fullName } = await request.json()

    // Validate input
    if (!email || !password || !fullName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    // Check if user exists (mock)
    const userExists = users.some((u) => u.email === email)
    if (userExists) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }

    // Create user (mock)
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      fullName,
      password, // In production, hash this with bcrypt
      createdAt: new Date(),
    }
    users.push(user)

    // Generate mock JWT token
    const token = Buffer.from(JSON.stringify({ userId: user.id, email })).toString("base64")

    return NextResponse.json({
      token,
      user: { id: user.id, email, fullName },
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

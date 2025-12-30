import { type NextRequest, NextResponse } from "next/server"
import { ADMIN_STATS } from "@/lib/sample-data"

export async function GET(request: NextRequest) {
  try {
    // In production, this would query the actual database
    return NextResponse.json({
      stats: ADMIN_STATS,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}

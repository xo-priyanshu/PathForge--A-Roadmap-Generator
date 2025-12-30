import { type NextRequest, NextResponse } from "next/server"
import { SAMPLE_USERS, SAMPLE_ROADMAPS } from "@/lib/sample-data"

export async function POST(request: NextRequest) {
  try {
    // In production, this would initialize actual database records
    // For now, we're just returning the sample data
    return NextResponse.json({
      success: true,
      message: "Sample data initialized",
      users: SAMPLE_USERS,
      roadmaps: SAMPLE_ROADMAPS,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to initialize data" }, { status: 500 })
  }
}

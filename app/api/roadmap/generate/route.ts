import { type NextRequest, NextResponse } from "next/server"
import { generateRoadmap } from "@/lib/roadmap-generator"

export async function POST(request: NextRequest) {
  try {
    const auth = request.headers.get("Authorization")
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    const roadmap = generateRoadmap({
      careerGoal: body.careerGoal,
      currentLevel: body.currentLevel,
      dailyTime: body.dailyTime,
      targetTimeline: body.targetTimeline,
      learningStyle: body.learningStyle,
      constraints: body.constraints,
    })

    // In production, save to database
    // For now, we'll return the generated roadmap
    return NextResponse.json(roadmap)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

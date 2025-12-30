"use client"

import { useAuth } from "@/hooks/use-auth"
import { AuthGuard } from "@/components/auth-guard"
import { RoadmapViewer } from "@/components/roadmap-viewer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Zap, ArrowLeft, Share2, Download } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { generateRoadmap } from "@/lib/roadmap-generator"
import type { Roadmap } from "@/lib/roadmap-generator"

function RoadmapPageContent({ params }: { params: { id: string } }) {
  const { user } = useAuth()
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In production, fetch from API
    // For now, generate from localStorage or sample data
    const stored = localStorage.getItem(`roadmap-${params.id}`)
    if (stored) {
      setRoadmap(JSON.parse(stored))
    } else {
      // Generate a sample roadmap
      const sample = generateRoadmap({
        careerGoal: "Full-Stack Web Developer",
        currentLevel: "Intermediate",
        dailyTime: "3-4 hours/day",
        targetTimeline: "3-6 months",
        learningStyle: "Mixed",
        constraints: "Looking for remote opportunities",
      })
      setRoadmap(sample)
    }
    setLoading(false)
  }, [params.id])

  if (loading) {
    return <div className="text-center py-12">Loading roadmap...</div>
  }

  if (!roadmap) {
    return <div className="text-center py-12">Roadmap not found</div>
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-primary">PathForge</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Link href="/dashboard" className="flex items-center gap-2 mb-8 text-primary hover:text-primary/80">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <Card className="p-4">
            <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">Career Goal</p>
            <p className="font-bold text-lg text-primary">{roadmap.careerGoal}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">Skill Level</p>
            <p className="font-bold text-lg">{roadmap.currentLevel}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">Daily Time</p>
            <p className="font-bold text-lg">{roadmap.dailyTime}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">Timeline</p>
            <p className="font-bold text-lg">{roadmap.targetTimeline}</p>
          </Card>
        </div>

        {/* Roadmap Viewer */}
        <RoadmapViewer phases={roadmap.phases} careerGoal={roadmap.careerGoal} />
      </div>
    </div>
  )
}

export default function RoadmapPage({ params }: { params: { id: string } }) {
  return (
    <AuthGuard>
      <RoadmapPageContent params={params} />
    </AuthGuard>
  )
}

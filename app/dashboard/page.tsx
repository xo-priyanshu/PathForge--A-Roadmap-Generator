"use client"

import { useAuth } from "@/hooks/use-auth"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProgressCharts } from "@/components/progress-charts"
import { ProgressTracker } from "@/components/progress-tracker"
import { Zap, LogOut, Settings, Menu, Flame, TrendingUp, Clock, Award } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import type { PhaseProgress } from "@/lib/progress"

function DashboardContent() {
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [phases, setPhases] = useState<PhaseProgress[]>([
    {
      phaseId: 1,
      phaseName: "Foundation",
      completedTopics: 2,
      totalTopics: 2,
      completedProjects: 1,
      totalProjects: 2,
      hoursSpent: 45,
      estimatedHours: 40,
      status: "in-progress",
      completionPercentage: 60,
    },
    {
      phaseId: 2,
      phaseName: "Core",
      completedTopics: 0,
      totalTopics: 3,
      completedProjects: 0,
      totalProjects: 2,
      hoursSpent: 0,
      estimatedHours: 80,
      status: "not-started",
      completionPercentage: 0,
    },
    {
      phaseId: 3,
      phaseName: "Advanced",
      completedTopics: 0,
      totalTopics: 3,
      completedProjects: 0,
      totalProjects: 2,
      hoursSpent: 0,
      estimatedHours: 60,
      status: "not-started",
      completionPercentage: 0,
    },
    {
      phaseId: 4,
      phaseName: "Projects",
      completedTopics: 0,
      totalTopics: 3,
      completedProjects: 0,
      totalProjects: 3,
      hoursSpent: 0,
      estimatedHours: 80,
      status: "not-started",
      completionPercentage: 0,
    },
  ])

  const hoursData = [
    { day: "Mon", hours: 3 },
    { day: "Tue", hours: 2 },
    { day: "Wed", hours: 4 },
    { day: "Thu", hours: 3 },
    { day: "Fri", hours: 5 },
    { day: "Sat", hours: 2 },
    { day: "Sun", hours: 3 },
  ]

  const phaseCompletion = phases.map((p) => ({
    phase: p.phaseName,
    percentage: p.completionPercentage,
  }))

  const overallProgress = Math.round(phases.reduce((sum, p) => sum + p.completionPercentage, 0) / phases.length)
  const totalHoursSpent = phases.reduce((sum, p) => sum + p.hoursSpent, 0)

  const handlePhaseUpdate = (phaseId: number, topic: string, completed: boolean) => {
    setPhases((prev) =>
      prev.map((phase) => {
        if (phase.phaseId !== phaseId) return phase
        // Update completion logic here
        return phase
      }),
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-muted rounded-lg">
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-primary" />
              <h1 className="text-2xl font-bold text-primary">PathForge</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:block">Welcome, {user?.email}</span>
            <div className="flex gap-2">
              <Link href="/profile">
                <Button variant="outline" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" size="icon" onClick={logout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-2">Your Learning Dashboard</h2>
          <p className="text-muted-foreground">Track your progress and stay motivated on your learning journey</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-2">Overall Progress</p>
                <p className="text-4xl font-bold text-primary">{overallProgress}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-2">Total Hours</p>
                <p className="text-4xl font-bold">{totalHoursSpent}</p>
              </div>
              <Clock className="w-8 h-8 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-2">Learning Streak</p>
                <p className="text-4xl font-bold">7</p>
              </div>
              <Flame className="w-8 h-8 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-2">Achievements</p>
                <p className="text-4xl font-bold">3</p>
              </div>
              <Award className="w-8 h-8 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="mb-12">
          <ProgressCharts hoursData={hoursData} phaseCompletion={phaseCompletion} />
        </div>

        {/* Progress Tracker */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold">Your Phases</h3>
            <Link href="/roadmap/sample">
              <Button variant="outline">View Full Roadmap</Button>
            </Link>
          </div>
          <ProgressTracker phases={phases} onPhaseUpdate={handlePhaseUpdate} />
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  )
}

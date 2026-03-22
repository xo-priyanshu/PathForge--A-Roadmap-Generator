"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Zap, Users, BookOpen, TrendingUp, LogOut, Menu } from "lucide-react"
import Link from "next/link"
import { SAMPLE_USERS, SAMPLE_ROADMAPS, ADMIN_STATS } from "@/lib/sample-data"
import { ThemeToggle } from "@/components/ui/theme-toggle"

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [initialized, setInitialized] = useState(false)

  const handleInitializeData = () => {
    // Simulate data initialization
    localStorage.setItem("admin_sample_data_initialized", "true")
    localStorage.setItem("sample_users", JSON.stringify(SAMPLE_USERS))
    localStorage.setItem("sample_roadmaps", JSON.stringify(SAMPLE_ROADMAPS))
    setInitialized(true)
  }

  useEffect(() => {
    const isInitialized = localStorage.getItem("admin_sample_data_initialized")
    setInitialized(!!isInitialized)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-muted rounded-lg">
              <Menu className="w-5 h-4" />
            </button>
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-primary" />
              <h1 className="text-2xl font-bold text-primary">PathForge Admin</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <LogOut className="w-4 h-4" />
                Back to App
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-2">Admin Dashboard</h2>
          <p className="text-muted-foreground">Manage users, roadmaps, and system settings</p>
        </div>

        {/* Initialization Alert */}
        {!initialized && (
          <Card className="p-6 mb-12 bg-accent/10 border-accent/30">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-lg mb-2">Initialize Sample Data</h3>
                <p className="text-muted-foreground mb-4">
                  Load sample users and roadmaps to test the application functionality
                </p>
              </div>
              <Button onClick={handleInitializeData} className="bg-primary hover:bg-primary/90">
                Initialize Data
              </Button>
            </div>
          </Card>
        )}

        {initialized && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-sm font-medium">Sample data initialized successfully</p>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-2">Total Users</p>
                <p className="text-4xl font-bold text-primary">{ADMIN_STATS.totalUsers}</p>
              </div>
              <Users className="w-8 h-8 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-2">Total Roadmaps</p>
                <p className="text-4xl font-bold">{ADMIN_STATS.totalRoadmaps}</p>
              </div>
              <BookOpen className="w-8 h-8 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-2">Avg Completion</p>
                <p className="text-4xl font-bold">{ADMIN_STATS.avgCompletionRate}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-2">Active (24h)</p>
                <p className="text-4xl font-bold">{ADMIN_STATS.activeUsers24h}</p>
              </div>
              <Users className="w-8 h-8 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Users Table */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6">Users</h3>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Career Goal</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Joined</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {SAMPLE_USERS.map((user) => (
                    <tr key={user.id} className="hover:bg-muted/50 transition">
                      <td className="px-6 py-4 text-sm font-medium">{user.fullName}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{user.email}</td>
                      <td className="px-6 py-4 text-sm">{user.careerGoal}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{user.createdAt.toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-sm">
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Roadmaps Table */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Roadmaps</h3>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">User</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Career Goal</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Level</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Progress</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Created</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {SAMPLE_ROADMAPS.map((roadmap) => {
                    const user = SAMPLE_USERS.find((u) => u.id === roadmap.userId)
                    return (
                      <tr key={roadmap.id} className="hover:bg-muted/50 transition">
                        <td className="px-6 py-4 text-sm font-medium">{user?.fullName}</td>
                        <td className="px-6 py-4 text-sm">{roadmap.careerGoal}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{roadmap.currentLevel}</td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-muted rounded-full">
                              <div
                                className="h-2 bg-primary rounded-full"
                                style={{ width: `${roadmap.completionPercentage}%` }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground">{roadmap.completionPercentage}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {roadmap.createdAt.toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

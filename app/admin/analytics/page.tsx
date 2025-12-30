"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Zap, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"

export default function AdminAnalyticsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const userSignupsData = [
    { week: "Week 1", users: 5 },
    { week: "Week 2", users: 8 },
    { week: "Week 3", users: 12 },
    { week: "Week 4", users: 3 },
  ]

  const completionData = [
    { name: "0-25%", value: 2, fill: "#5e3d99" },
    { name: "25-50%", value: 1, fill: "#a56eff" },
    { name: "50-75%", value: 0, fill: "#ff9f43" },
    { name: "75-100%", value: 0, fill: "#1dd1a1" },
  ]

  const roadmapPopularity = [
    { goal: "Full-Stack", count: 1 },
    { goal: "Data Science", count: 1 },
    { goal: "Backend", count: 1 },
  ]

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
              <h1 className="text-2xl font-bold text-primary">PathForge Admin</h1>
            </div>
          </div>
          <Link href="/">
            <Button variant="outline" size="sm">
              Back to App
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold mb-12">Analytics & Insights</h2>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* User Signups */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4">User Signups (Last 4 Weeks)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={userSignupsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="week" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                  labelStyle={{ color: "var(--color-foreground)" }}
                />
                <Bar dataKey="users" fill="var(--color-primary)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Completion Distribution */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4">Completion Rate Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={completionData} cx="50%" cy="50%" labelLine={false} label outerRadius={100} dataKey="value">
                  {completionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Popular Roadmaps */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4">Most Popular Career Goals</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={roadmapPopularity} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis type="number" stroke="var(--color-muted-foreground)" />
                <YAxis type="category" dataKey="goal" stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                  labelStyle={{ color: "var(--color-foreground)" }}
                />
                <Bar dataKey="count" fill="var(--color-primary)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </div>
  )
}

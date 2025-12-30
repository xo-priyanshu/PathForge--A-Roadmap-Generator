"use client"

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface ProgressChartsProps {
  hoursData: Array<{ day: string; hours: number }>
  phaseCompletion: Array<{ phase: string; percentage: number }>
}

export function ProgressCharts({ hoursData, phaseCompletion }: ProgressChartsProps) {
  const COLORS = ["#5e3d99", "#a56eff", "#ff9f43", "#1dd1a1", "#ee5a6f"]

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Learning Hours Trend */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">Learning Hours (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={hoursData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
              labelStyle={{ color: "var(--color-foreground)" }}
            />
            <Line
              type="monotone"
              dataKey="hours"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={{ fill: "var(--color-primary)" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Phase Completion */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">Phase Completion Status</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={phaseCompletion}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="phase" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
              labelStyle={{ color: "var(--color-foreground)" }}
            />
            <Bar dataKey="percentage" fill="var(--color-primary)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}

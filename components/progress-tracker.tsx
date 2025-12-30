"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, ChevronDown } from "lucide-react"
import type { PhaseProgress } from "@/lib/progress"

interface ProgressTrackerProps {
  phases: PhaseProgress[]
  onPhaseUpdate: (phaseId: number, topic: string, completed: boolean) => void
}

export function ProgressTracker({ phases, onPhaseUpdate }: ProgressTrackerProps) {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-50 border-green-200"
      case "in-progress":
        return "bg-blue-50 border-blue-200"
      default:
        return "bg-muted"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-600 hover:bg-green-600">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-blue-600 hover:bg-blue-600">In Progress</Badge>
      default:
        return <Badge variant="outline">Not Started</Badge>
    }
  }

  return (
    <div className="space-y-4">
      {phases.map((phase) => (
        <Card key={phase.phaseId} className={`overflow-hidden border-l-4 ${getStatusColor(phase.status)}`}>
          <button
            onClick={() => setExpandedPhase(expandedPhase === phase.phaseId ? null : phase.phaseId)}
            className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="flex flex-col items-center justify-center w-16 h-16 rounded-lg bg-primary/10">
                <span className="text-2xl font-bold text-primary">{phase.completionPercentage}%</span>
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-lg mb-1">{phase.phaseName}</h3>
                <p className="text-sm text-muted-foreground">
                  {phase.completedTopics} of {phase.totalTopics} topics • {phase.completedProjects} of{" "}
                  {phase.totalProjects} projects
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {getStatusBadge(phase.status)}
              <ChevronDown
                className={`w-5 h-5 text-muted-foreground transition-transform ${
                  expandedPhase === phase.phaseId ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          {expandedPhase === phase.phaseId && (
            <div className="border-t border-border px-6 py-4 space-y-4 bg-muted/20">
              {/* Progress Bar */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold">Overall Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {phase.hoursSpent} / {phase.estimatedHours} hours
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${phase.completionPercentage}%` }}
                  />
                </div>
              </div>

              {/* Topics Section */}
              <div>
                <p className="text-sm font-semibold mb-3">
                  Topics ({phase.completedTopics}/{phase.totalTopics})
                </p>
                <div className="space-y-2">
                  {[...Array(phase.totalTopics)].map((_, idx) => {
                    const isCompleted = idx < phase.completedTopics
                    return (
                      <button
                        key={idx}
                        onClick={() => onPhaseUpdate(phase.phaseId, `topic-${idx}`, !isCompleted)}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition text-left"
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        )}
                        <span className={isCompleted ? "line-through text-muted-foreground" : ""}>Topic {idx + 1}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Projects Section */}
              <div>
                <p className="text-sm font-semibold mb-3">
                  Projects ({phase.completedProjects}/{phase.totalProjects})
                </p>
                <div className="space-y-2">
                  {[...Array(phase.totalProjects)].map((_, idx) => {
                    const isCompleted = idx < phase.completedProjects
                    return (
                      <button
                        key={idx}
                        onClick={() => onPhaseUpdate(phase.phaseId, `project-${idx}`, !isCompleted)}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition text-left"
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        )}
                        <span className={isCompleted ? "line-through text-muted-foreground" : ""}>
                          Project {idx + 1}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 mt-4" size="sm">
                Log Learning Hours
              </Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}

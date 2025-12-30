export interface PhaseProgress {
  phaseId: number
  phaseName: string
  completedTopics: number
  totalTopics: number
  completedProjects: number
  totalProjects: number
  hoursSpent: number
  estimatedHours: number
  status: "not-started" | "in-progress" | "completed"
  completionPercentage: number
}

export interface UserProgress {
  roadmapId: string
  totalCompletionPercentage: number
  totalHoursSpent: number
  totalEstimatedHours: number
  streakDays: number
  lastActivityDate: string
  phaseProgress: PhaseProgress[]
}

export function calculatePhaseProgress(
  completedTopics: number,
  totalTopics: number,
  completedProjects: number,
  totalProjects: number,
): number {
  const topicWeight = totalTopics > 0 ? (completedTopics / totalTopics) * 50 : 0
  const projectWeight = totalProjects > 0 ? (completedProjects / totalProjects) * 50 : 0
  return Math.round(topicWeight + projectWeight)
}

export function calculateOverallProgress(phaseProgress: PhaseProgress[]): number {
  if (phaseProgress.length === 0) return 0
  const total = phaseProgress.reduce((sum, phase) => sum + phase.completionPercentage, 0)
  return Math.round(total / phaseProgress.length)
}

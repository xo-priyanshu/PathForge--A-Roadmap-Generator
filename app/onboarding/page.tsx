"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Zap, ArrowRight, ArrowLeft } from "lucide-react"
import { AuthGuard } from "@/components/auth-guard"

const CAREER_GOALS = [
  "Full-Stack Web Developer",
  "Frontend Developer",
  "Backend Developer",
  "Python Data Scientist",
  "Java Backend Developer",
  "Mobile App Developer",
  "DevOps Engineer",
  "Cloud Architect",
]

const SKILL_LEVELS = ["Beginner", "Intermediate", "Advanced"]
const TIME_COMMITMENTS = ["1-2 hours/day", "2-3 hours/day", "3-4 hours/day", "4+ hours/day"]
const LEARNING_STYLES = ["Video", "Reading", "Hands-on", "Mixed"]

function OnboardingContent() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    careerGoal: "",
    currentLevel: "",
    dailyTime: "",
    targetTimeline: "",
    learningStyle: "",
    constraints: "",
  })
  const [loading, setLoading] = useState(false)

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/roadmap/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to generate roadmap")
      }

      const data = await response.json()
      localStorage.setItem("roadmapId", data.id)
      router.push("/dashboard")
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/10">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-center gap-3">
          <Zap className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold text-primary">PathForge</h1>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    s <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {s}
                </div>
                {s < 3 && <div className={`flex-1 h-1 mx-2 ${s < step ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Card className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">What's your career goal?</h2>
                <p className="text-muted-foreground">Choose the role or field you want to specialize in</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">
                {CAREER_GOALS.map((goal) => (
                  <button
                    key={goal}
                    onClick={() => setFormData({ ...formData, careerGoal: goal })}
                    className={`p-4 rounded-lg border-2 text-left transition ${
                      formData.careerGoal === goal
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">Tell us about yourself</h2>
                <p className="text-muted-foreground">Help us create a roadmap that matches your situation</p>
              </div>

              <div className="space-y-4 mt-8">
                <div>
                  <Label>Current Skill Level</Label>
                  <Select
                    value={formData.currentLevel}
                    onValueChange={(value) => setFormData({ ...formData, currentLevel: value })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select your level" />
                    </SelectTrigger>
                    <SelectContent>
                      {SKILL_LEVELS.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Daily Time Commitment</Label>
                  <Select
                    value={formData.dailyTime}
                    onValueChange={(value) => setFormData({ ...formData, dailyTime: value })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select time commitment" />
                    </SelectTrigger>
                    <SelectContent>
                      {TIME_COMMITMENTS.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Target Timeline</Label>
                  <Input
                    placeholder="e.g., 3-6 months, 1 year"
                    value={formData.targetTimeline}
                    onChange={(e) => setFormData({ ...formData, targetTimeline: e.target.value })}
                    className="mt-2"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">Customize your learning path</h2>
                <p className="text-muted-foreground">Help us tailor the roadmap to your preferences</p>
              </div>

              <div className="space-y-4 mt-8">
                <div>
                  <Label>Preferred Learning Style</Label>
                  <Select
                    value={formData.learningStyle}
                    onValueChange={(value) => setFormData({ ...formData, learningStyle: value })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select learning style" />
                    </SelectTrigger>
                    <SelectContent>
                      {LEARNING_STYLES.map((style) => (
                        <SelectItem key={style} value={style}>
                          {style}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Any Constraints or Goals?</Label>
                  <Input
                    placeholder="e.g., College student, limited budget, looking for remote jobs"
                    value={formData.constraints}
                    onChange={(e) => setFormData({ ...formData, constraints: e.target.value })}
                    className="mt-2"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 justify-between mt-12">
            <Button variant="outline" onClick={handleBack} disabled={step === 1} className="gap-2 bg-transparent">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            {step < 3 ? (
              <Button
                onClick={handleNext}
                disabled={
                  (step === 1 && !formData.careerGoal) ||
                  (step === 2 && (!formData.currentLevel || !formData.dailyTime || !formData.targetTimeline))
                }
                className="bg-primary hover:bg-primary/90 gap-2"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={loading} className="bg-primary hover:bg-primary/90 gap-2">
                {loading ? "Generating Roadmap..." : "Generate My Roadmap"}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default function OnboardingPage() {
  return (
    <AuthGuard>
      <OnboardingContent />
    </AuthGuard>
  )
}

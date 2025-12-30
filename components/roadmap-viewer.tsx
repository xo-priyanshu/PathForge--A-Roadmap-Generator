"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, ChevronDown, BookOpen, Target, Clock } from "lucide-react"
import type { Phase } from "@/lib/roadmap-generator"

interface RoadmapViewerProps {
  phases: Phase[]
  careerGoal: string
}

export function RoadmapViewer({ phases, careerGoal }: RoadmapViewerProps) {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(0)
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Your Learning Roadmap</h2>
        <p className="text-muted-foreground text-lg">Personalized for: {careerGoal}</p>
      </div>

      {/* Timeline View */}
      <div className="space-y-4">
        {phases.map((phase, idx) => (
          <Card key={idx} className="overflow-hidden">
            {/* Phase Header */}
            <button
              onClick={() => setExpandedPhase(expandedPhase === idx ? null : idx)}
              className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition"
            >
              <div className="flex items-center gap-4 flex-1 text-left">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">{phase.order}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{phase.name}</h3>
                  <p className="text-sm text-muted-foreground">{phase.description}</p>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{phase.duration}</span>
                  </div>
                  <Badge variant="secondary">{phase.estimatedHours} hours</Badge>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-muted-foreground transition-transform ${
                  expandedPhase === idx ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Phase Content */}
            {expandedPhase === idx && (
              <div className="border-t border-border">
                {/* Topics Section */}
                <div className="p-6 space-y-4">
                  <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    Topics to Learn
                  </h4>

                  <div className="space-y-3 ml-8">
                    {phase.topics.map((topic, topicIdx) => (
                      <div key={topicIdx}>
                        <button
                          onClick={() =>
                            setExpandedTopic(expandedTopic === `${idx}-${topicIdx}` ? null : `${idx}-${topicIdx}`)
                          }
                          className="w-full text-left p-3 rounded-lg border border-border hover:bg-muted/50 transition"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold">{topic.name}</p>
                              <p className="text-sm text-muted-foreground">{topic.duration}</p>
                            </div>
                            <ChevronDown
                              className={`w-4 h-4 text-muted-foreground transition-transform ${
                                expandedTopic === `${idx}-${topicIdx}` ? "rotate-180" : ""
                              }`}
                            />
                          </div>

                          {expandedTopic === `${idx}-${topicIdx}` && (
                            <div className="mt-3 pt-3 border-t border-border space-y-3">
                              <div>
                                <p className="text-sm font-semibold text-muted-foreground mb-2">Subtopics:</p>
                                <ul className="space-y-1">
                                  {topic.subtopics.map((subtopic, subIdx) => (
                                    <li key={subIdx} className="text-sm text-muted-foreground flex items-center gap-2">
                                      <Circle className="w-2 h-2 fill-primary text-primary" />
                                      {subtopic}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-muted-foreground mb-2">Resources:</p>
                                <div className="flex flex-wrap gap-2">
                                  {topic.resources.map((resource, resIdx) => (
                                    <Badge key={resIdx} variant="outline">
                                      {resource}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects Section */}
                <div className="px-6 pb-6">
                  <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Hands-On Projects
                  </h4>
                  <div className="ml-8 space-y-2">
                    {phase.projects.map((project, projIdx) => (
                      <div key={projIdx} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="font-medium">{project}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="px-6 pb-6 flex gap-3">
                  <Button className="flex-1 bg-primary hover:bg-primary/90" size="sm">
                    Start This Phase
                  </Button>
                  <Button variant="outline" size="sm">
                    View Resources
                  </Button>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Summary Card */}
      <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
        <h3 className="font-bold text-lg mb-4">Timeline Summary</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {phases.map((phase, idx) => (
            <div key={idx} className="text-center">
              <p className="text-sm text-muted-foreground mb-2">{phase.name}</p>
              <p className="font-bold text-lg text-primary">{phase.duration}</p>
              <p className="text-xs text-muted-foreground mt-1">{phase.estimatedHours}h total</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

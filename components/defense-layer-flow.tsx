"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Shield,
  Filter,
  GitBranch,
  User,
  Brain,
  Lightbulb,
  Play,
  CheckCircle2,
  XCircle,
} from "lucide-react"

interface DefenseLayerFlowProps {
  totalProcessed: number
  blocked: number
  humanReview: number
  allowed: number
}

export function DefenseLayerFlow({ totalProcessed, blocked, humanReview, allowed }: DefenseLayerFlowProps) {
  const layers = [
    {
      name: "Input Preprocessing",
      icon: Shield,
      description: "Initial validation",
      processed: totalProcessed,
      color: "bg-primary/10 text-primary border-primary/20",
    },
    {
      name: "Content Filter",
      icon: Filter,
      description: "Multi-layer detection",
      processed: totalProcessed,
      color: "bg-primary/10 text-primary border-primary/20",
      sublayers: ["Pattern Match", "Prompt Shield", "Semantic Analysis", "SLM Judge"],
    },
    {
      name: "Decision Engine",
      icon: GitBranch,
      description: "Route determination",
      processed: totalProcessed,
      color: "bg-primary/10 text-primary border-primary/20",
    },
  ]

  const outcomes = [
    {
      name: "Blocked",
      icon: XCircle,
      count: blocked,
      color: "bg-destructive/10 text-destructive border-destructive/20",
      percentage: ((blocked / totalProcessed) * 100).toFixed(1),
    },
    {
      name: "Human Review",
      icon: User,
      count: humanReview,
      color: "bg-warning/10 text-warning border-warning/20",
      percentage: ((humanReview / totalProcessed) * 100).toFixed(1),
    },
    {
      name: "Allowed",
      icon: CheckCircle2,
      count: allowed,
      color: "bg-success/10 text-success border-success/20",
      percentage: ((allowed / totalProcessed) * 100).toFixed(1),
    },
  ]

  const processingStages = [
    { name: "Task Analysis", icon: Brain },
    { name: "Planning", icon: Lightbulb },
    { name: "Execution", icon: Play },
  ]

  return (
    <Card className="p-6 bg-card border-border">
      <h3 className="text-lg font-semibold text-foreground mb-6">Defense Layer Flow</h3>

      <div className="space-y-8">
        {/* Input Flow */}
        <div className="flex items-center gap-3 flex-wrap">
          {layers.map((layer, index) => {
            const Icon = layer.icon
            return (
              <div key={layer.name} className="flex items-center gap-3">
                <div className={`p-4 rounded-lg border-2 ${layer.color} min-w-[180px]`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-5 w-5" />
                    <span className="font-semibold text-sm">{layer.name}</span>
                  </div>
                  <p className="text-xs opacity-80">{layer.description}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {layer.processed.toLocaleString()} processed
                  </Badge>
                  {layer.sublayers && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {layer.sublayers.map((sub) => (
                        <Badge key={sub} variant="secondary" className="text-[10px] px-1.5 py-0.5">
                          {sub}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                {index < layers.length - 1 && <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />}
              </div>
            )
          })}
        </div>

        {/* Decision Outcomes */}
        <div className="border-t pt-6">
          <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <GitBranch className="h-4 w-4" />
            Decision Outcomes
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {outcomes.map((outcome) => {
              const Icon = outcome.icon
              return (
                <div key={outcome.name} className={`p-4 rounded-lg border-2 ${outcome.color}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-5 w-5" />
                      <span className="font-semibold text-sm">{outcome.name}</span>
                    </div>
                    <Badge variant="outline">{outcome.percentage}%</Badge>
                  </div>
                  <p className="text-2xl font-bold">{outcome.count.toLocaleString()}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Processing Pipeline (for allowed requests) */}
        <div className="border-t pt-6">
          <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Play className="h-4 w-4" />
            Processing Pipeline (Allowed Requests)
          </h4>
          <div className="flex items-center gap-3 flex-wrap">
            {processingStages.map((stage, index) => {
              const Icon = stage.icon
              return (
                <div key={stage.name} className="flex items-center gap-3">
                  <div className="p-3 rounded-lg border-2 bg-success/5 text-success border-success/20 min-w-[140px]">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span className="font-semibold text-sm">{stage.name}</span>
                    </div>
                  </div>
                  {index < processingStages.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Card>
  )
}

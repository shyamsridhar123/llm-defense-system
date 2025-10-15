"use client"

import { Card } from "@/components/ui/card"
import type { ActionLog } from "@/lib/types"
import { CheckCircle2, X, Flag, AlertTriangle, Zap } from "lucide-react"

interface WorkflowStatsProps {
  actions: ActionLog[]
}

export function WorkflowStats({ actions }: WorkflowStatsProps) {
  const actionCounts = actions.reduce(
    (acc, action) => {
      acc[action.action] = (acc[action.action] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const aiAssistedCount = actions.filter((a) => a.aiRecommendationId).length
  const aiAssistedPercentage = actions.length > 0 ? (aiAssistedCount / actions.length) * 100 : 0

  const stats = [
    {
      label: "Blocked",
      value: actionCounts.block || 0,
      icon: X,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      label: "Allowed",
      value: actionCounts.allow || 0,
      icon: CheckCircle2,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "Flagged",
      value: actionCounts.flag || 0,
      icon: Flag,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      label: "Escalated",
      value: actionCounts.escalate || 0,
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-4 bg-card border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                </div>
                <div className={`h-10 w-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">AI-Assisted Decisions</p>
            <p className="text-3xl font-bold text-foreground mt-1">{aiAssistedPercentage.toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground mt-2">
              {aiAssistedCount} of {actions.length} total actions
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Zap className="h-6 w-6 text-primary" />
          </div>
        </div>
      </Card>
    </div>
  )
}

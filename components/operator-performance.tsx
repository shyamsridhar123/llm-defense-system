"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ActionLog } from "@/lib/types"
import { CheckCircle2, X, Flag, AlertTriangle, TrendingUp, Award, Clock } from "lucide-react"

interface OperatorPerformanceProps {
  actions: ActionLog[]
}

export function OperatorPerformance({ actions }: OperatorPerformanceProps) {
  // Calculate operator stats
  const operatorStats = actions.reduce(
    (acc, action) => {
      if (!acc[action.performedBy]) {
        acc[action.performedBy] = {
          name: action.performedBy,
          total: 0,
          blocked: 0,
          allowed: 0,
          flagged: 0,
          escalated: 0,
          aiAssisted: 0,
          avgResponseTime: 18, // Mock data - in real app, calculate from timestamps
        }
      }
      acc[action.performedBy].total++
      // Map action types to stat properties
      if (action.action === "block") acc[action.performedBy].blocked++
      else if (action.action === "allow") acc[action.performedBy].allowed++
      else if (action.action === "flag") acc[action.performedBy].flagged++
      else if (action.action === "escalate") acc[action.performedBy].escalated++
      
      if (action.aiRecommendationId) {
        acc[action.performedBy].aiAssisted++
      }
      return acc
    },
    {} as Record<
      string,
      {
        name: string
        total: number
        blocked: number
        allowed: number
        flagged: number
        escalated: number
        aiAssisted: number
        avgResponseTime: number
      }
    >,
  )

  // Sort by total actions
  const sortedOperators = Object.values(operatorStats).sort((a, b) => b.total - a.total)

  const getActionIcon = (action: string) => {
    switch (action) {
      case "blocked":
        return <X className="h-3 w-3" />
      case "allowed":
        return <CheckCircle2 className="h-3 w-3" />
      case "flagged":
        return <Flag className="h-3 w-3" />
      case "escalated":
        return <AlertTriangle className="h-3 w-3" />
      default:
        return null
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getAvatarColor = (index: number) => {
    const colors = ["bg-[#54B848]", "bg-blue-500", "bg-purple-500", "bg-orange-500", "bg-pink-500"]
    return colors[index % colors.length]
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Leaderboard */}
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#54B848]" />
            <h3 className="text-lg font-semibold text-foreground">Operator Leaderboard</h3>
          </div>
          <Badge variant="outline">Today</Badge>
        </div>

        <div className="space-y-4">
          {sortedOperators.map((operator, index) => (
            <div key={operator.name} className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg border border-border">
              <div className="flex items-center gap-3 flex-1">
                <div className="relative">
                  <div className={`h-10 w-10 rounded-full ${getAvatarColor(index)} flex items-center justify-center`}>
                    <span className="text-sm font-bold text-white">{getInitials(operator.name)}</span>
                  </div>
                  {index === 0 && (
                    <div className="absolute -top-1 -right-1 h-5 w-5 bg-yellow-500 rounded-full flex items-center justify-center">
                      <Award className="h-3 w-3 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{operator.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-muted-foreground">{operator.total} actions</span>
                    <span className="text-xs text-[#54B848]">
                      {((operator.aiAssisted / operator.total) * 100).toFixed(0)}% AI-assisted
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1 text-sm font-bold text-foreground">
                  <TrendingUp className="h-4 w-4 text-[#54B848]" />
                  {operator.total}
                </div>
                <p className="text-xs text-muted-foreground mt-1">~{operator.avgResponseTime}s avg</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Team Performance */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-lg font-semibold text-foreground mb-6">Team Performance</h3>

        <div className="space-y-4">
          {sortedOperators.map((operator, index) => (
            <div key={operator.name} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`h-8 w-8 rounded-full ${getAvatarColor(index)} flex items-center justify-center`}>
                    <span className="text-xs font-bold text-white">{getInitials(operator.name)}</span>
                  </div>
                  <span className="text-sm font-medium text-foreground">{operator.name}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {operator.total} total
                </Badge>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div className="p-2 bg-destructive/10 rounded text-center border border-destructive/20">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {getActionIcon("blocked")}
                    <span className="text-xs font-bold text-destructive">{operator.blocked}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Blocked</p>
                </div>

                <div className="p-2 bg-[#54B848]/10 rounded text-center border border-[#54B848]/20">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {getActionIcon("allowed")}
                    <span className="text-xs font-bold text-[#54B848]">{operator.allowed}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Allowed</p>
                </div>

                <div className="p-2 bg-yellow-500/10 rounded text-center border border-yellow-500/20">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {getActionIcon("flagged")}
                    <span className="text-xs font-bold text-yellow-600">{operator.flagged}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Flagged</p>
                </div>

                <div className="p-2 bg-orange-500/10 rounded text-center border border-orange-500/20">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {getActionIcon("escalated")}
                    <span className="text-xs font-bold text-orange-600">{operator.escalated}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Escalated</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Summary */}
        <div className="mt-6 pt-6 border-t">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Clock className="h-4 w-4 text-[#54B848]" />
              </div>
              <p className="text-2xl font-bold text-foreground">18s</p>
              <p className="text-xs text-muted-foreground">Avg response time</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="h-4 w-4 text-[#54B848]" />
              </div>
              <p className="text-2xl font-bold text-foreground">94%</p>
              <p className="text-xs text-muted-foreground">Accuracy rate</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Award className="h-4 w-4 text-[#54B848]" />
              </div>
              <p className="text-2xl font-bold text-foreground">{actions.length}</p>
              <p className="text-xs text-muted-foreground">Total actions</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

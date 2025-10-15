"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, TrendingUp, TrendingDown, AlertCircle, Brain } from "lucide-react"
import type { SystemMetrics } from "@/lib/types"

interface AIInsightsPanelProps {
  metrics: SystemMetrics
}

export function AIInsightsPanel({ metrics }: AIInsightsPanelProps) {
  const insights = [
    {
      type: "trend",
      severity: "warning",
      title: "Increased Attack Attempts",
      description: "23% increase in prompt injection attempts in the last hour",
      icon: TrendingUp,
      recommendation: "Consider tightening security filters for the next 2 hours",
    },
    {
      type: "pattern",
      severity: "info",
      title: "New Attack Pattern Detected",
      description: "AI identified a novel role manipulation technique",
      icon: Brain,
      recommendation: "Update pattern matching rules to include this variant",
    },
    {
      type: "performance",
      severity: "success",
      title: "Detection Accuracy Improved",
      description: "Model accuracy increased to 94.7% after recent updates",
      icon: TrendingDown,
      recommendation: "Continue monitoring for false positives",
    },
    {
      type: "alert",
      severity: "critical",
      title: "Coordinated Attack Suspected",
      description: "Multiple similar attempts from different IPs detected",
      icon: AlertCircle,
      recommendation: "Escalate to security team for investigation",
    },
  ]

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">AI-Powered Insights</h2>
      </div>

      <div className="space-y-4">
        {insights.map((insight, idx) => {
          const Icon = insight.icon
          return (
            <div
              key={idx}
              className={`p-4 rounded-lg border ${
                insight.severity === "critical"
                  ? "bg-destructive/10 border-destructive/20"
                  : insight.severity === "warning"
                    ? "bg-warning/10 border-warning/20"
                    : insight.severity === "success"
                      ? "bg-success/10 border-success/20"
                      : "bg-primary/10 border-primary/20"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`p-2 rounded-lg ${
                    insight.severity === "critical"
                      ? "bg-destructive/20"
                      : insight.severity === "warning"
                        ? "bg-warning/20"
                        : insight.severity === "success"
                          ? "bg-success/20"
                          : "bg-primary/20"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      insight.severity === "critical"
                        ? "text-destructive"
                        : insight.severity === "warning"
                          ? "text-warning"
                          : insight.severity === "success"
                            ? "text-success"
                            : "text-primary"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-foreground">{insight.title}</h3>
                    <Badge
                      variant="outline"
                      className={
                        insight.severity === "critical"
                          ? "border-destructive text-destructive"
                          : insight.severity === "warning"
                            ? "border-warning text-warning"
                            : insight.severity === "success"
                              ? "border-success text-success"
                              : "border-primary text-primary"
                      }
                    >
                      {insight.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                  <div className="bg-background/50 p-2 rounded border border-border">
                    <p className="text-xs text-foreground">
                      <span className="font-medium">Recommendation:</span> {insight.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

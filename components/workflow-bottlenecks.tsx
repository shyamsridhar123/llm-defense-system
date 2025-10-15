"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, TrendingDown, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"

export function WorkflowBottlenecks() {
  const bottlenecks = [
    {
      stage: "Human Review Queue",
      severity: "high",
      impact: "89 alerts waiting",
      avgDelay: "2.3 hours",
      recommendation: "Consider adding operators or adjusting auto-allow thresholds",
      action: "View Queue",
      actionLink: "/review",
    },
    {
      stage: "Semantic Similarity Detection",
      severity: "medium",
      impact: "24 false positives",
      avgDelay: "145ms latency",
      recommendation: "Retrain embedding model with recent data to improve accuracy",
      action: "View Analytics",
      actionLink: "/",
    },
    {
      stage: "Pattern Matching",
      severity: "medium",
      impact: "18 false positives",
      avgDelay: "Pattern complexity",
      recommendation: "Review and optimize regex patterns for common legitimate queries",
      action: "View Patterns",
      actionLink: "/alerts",
    },
  ]

  const insights = [
    {
      title: "Peak Load Detected",
      description: "Review queue builds up during 2-4 PM EST. Consider shift overlap.",
      type: "warning",
    },
    {
      title: "Detection Accuracy Improving",
      description: "False positive rate decreased 15% this week with updated models.",
      type: "success",
    },
    {
      title: "Operator Efficiency",
      description: "AI-assisted decisions are 3.2x faster than manual reviews.",
      type: "info",
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
      case "low":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "success":
        return <Zap className="h-4 w-4 text-[#54B848]" />
      case "info":
        return <TrendingDown className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getInsightBg = (type: string) => {
    switch (type) {
      case "warning":
        return "bg-yellow-500/5 border-yellow-500/20"
      case "success":
        return "bg-[#54B848]/5 border-[#54B848]/20"
      case "info":
        return "bg-blue-500/5 border-blue-500/20"
      default:
        return "bg-muted/20 border-border"
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* Bottlenecks */}
      <div className="xl:col-span-2">
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center gap-2 mb-6">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            <h3 className="text-lg font-semibold text-foreground">Workflow Bottlenecks</h3>
          </div>

          <div className="space-y-4">
            {bottlenecks.map((bottleneck, index) => (
              <div
                key={index}
                className="p-4 bg-muted/20 rounded-lg border-2 border-border hover:border-[#54B848]/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-sm font-semibold text-foreground">{bottleneck.stage}</h4>
                      <Badge className={getSeverityColor(bottleneck.severity)}>
                        {bottleneck.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>
                        <span className="font-semibold">Impact:</span> {bottleneck.impact}
                      </p>
                      <p>
                        <span className="font-semibold">Delay:</span> {bottleneck.avgDelay}
                      </p>
                    </div>
                  </div>
                  <Link href={bottleneck.actionLink}>
                    <Button size="sm" variant="outline" className="ml-4">
                      {bottleneck.action}
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Button>
                  </Link>
                </div>

                <div className="mt-3 p-3 bg-blue-500/5 border border-blue-500/20 rounded">
                  <p className="text-xs text-foreground">
                    <span className="font-semibold text-blue-600">Recommendation:</span> {bottleneck.recommendation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Insights */}
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center gap-2 mb-6">
          <Zap className="h-5 w-5 text-[#54B848]" />
          <h3 className="text-lg font-semibold text-foreground">System Insights</h3>
        </div>

        <div className="space-y-4">
          {insights.map((insight, index) => (
            <div key={index} className={`p-4 rounded-lg border ${getInsightBg(insight.type)}`}>
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{getInsightIcon(insight.type)}</div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-foreground mb-1">{insight.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t">
          <div className="text-center">
            <p className="text-xs text-muted-foreground mb-3">Overall System Efficiency</p>
            <div className="flex items-baseline justify-center gap-2">
              <p className="text-3xl font-bold text-[#54B848]">94.7%</p>
              <Badge variant="outline" className="text-xs text-[#54B848]">
                +2.3%
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-2">vs. last week</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

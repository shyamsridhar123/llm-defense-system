"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { AIRecommendation } from "@/lib/types"
import { Sparkles, CheckCircle2, AlertTriangle } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface RecommendationComparisonProps {
  recommendations: AIRecommendation[]
}

export function RecommendationComparison({ recommendations }: RecommendationComparisonProps) {
  const actionStats = recommendations.reduce(
    (acc, rec) => {
      acc[rec.recommendedAction] = (acc[rec.recommendedAction] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const avgConfidence = recommendations.reduce((sum, rec) => sum + rec.confidence, 0) / recommendations.length || 0

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">AI Recommendation Analysis</h2>
      </div>

      <div className="space-y-6">
        {/* Average Confidence */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Average Confidence</span>
            <span className="text-sm font-semibold text-foreground">{(avgConfidence * 100).toFixed(1)}%</span>
          </div>
          <Progress value={avgConfidence * 100} className="h-2" />
        </div>

        {/* Action Distribution */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Recommended Actions</h3>
          <div className="space-y-2">
            {Object.entries(actionStats).map(([action, count]) => (
              <div key={action} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2">
                  {action === "block" ? (
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-success" />
                  )}
                  <span className="text-sm font-medium text-foreground capitalize">{action}</span>
                </div>
                <Badge variant="outline">{count}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Recommendations */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Recent Recommendations</h3>
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {recommendations.slice(0, 5).map((rec) => (
              <div key={rec.id} className="p-3 bg-muted/30 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <Badge className="bg-primary text-primary-foreground">{rec.recommendedAction.toUpperCase()}</Badge>
                  <span className="text-xs text-muted-foreground">{(rec.confidence * 100).toFixed(0)}%</span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">{rec.reasoning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}

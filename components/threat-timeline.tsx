"use client"

import { Card } from "@/components/ui/card"
import type { Alert } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { getThreatBadgeColor } from "@/lib/utils/threat-colors"
import { Clock, User, Globe } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface ThreatTimelineProps {
  alerts: Alert[]
}

export function ThreatTimeline({ alerts }: ThreatTimelineProps) {
  return (
    <Card className="p-4 bg-card border-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Recent Threats</h2>
        <Badge variant="outline" className="text-xs">
          Live
          <span className="ml-2 h-2 w-2 bg-success rounded-full animate-pulse" />
        </Badge>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto max-h-[350px]">
        {alerts.map((alert, index) => (
          <div key={alert.id} className="relative pl-6 pb-4 border-l-2 border-border last:border-l-0 last:pb-0">
            <div
              className={`absolute left-[-5px] top-0 h-3 w-3 rounded-full ${
                alert.threatLevel === "critical"
                  ? "bg-destructive"
                  : alert.threatLevel === "high"
                    ? "bg-warning"
                    : alert.threatLevel === "medium"
                      ? "bg-primary"
                      : "bg-chart-5"
              }`}
            />

            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className={getThreatBadgeColor(alert.threatLevel)}>{alert.threatLevel.toUpperCase()}</Badge>
                <Badge variant="outline" className="text-xs">
                  {alert.detectionMethod}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
                </span>
              </div>

              <p className="text-sm text-foreground font-mono bg-muted/50 p-2 rounded border border-border">
                {alert.userPrompt}
              </p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {alert.userId && (
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {alert.userId}
                  </span>
                )}
                {alert.metadata.ipAddress && (
                  <span className="flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    {alert.metadata.ipAddress}
                  </span>
                )}
                <span className="ml-auto">Confidence: {(alert.confidence * 100).toFixed(0)}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

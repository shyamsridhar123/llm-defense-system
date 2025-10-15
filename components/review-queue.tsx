"use client"
import type { Alert } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getThreatBadgeColor, getThreatBgColor } from "@/lib/utils/threat-colors"
import { ChevronRight, Clock } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface ReviewQueueProps {
  alerts: Alert[]
  onSelectAlert: (alert: Alert) => void
  selectedAlertId?: string
}

export function ReviewQueue({ alerts, onSelectAlert, selectedAlertId }: ReviewQueueProps) {
  const pendingAlerts = alerts.filter((a) => a.status === "pending" || a.status === "reviewing")

  return (
    <Card className="p-4 md:p-6 bg-card border-border flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-4 md:mb-6 flex-shrink-0">
        <div>
          <h2 className="text-base md:text-lg font-semibold text-foreground">Review Queue</h2>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">{pendingAlerts.length} items pending review</p>
        </div>
        <Badge variant="outline" className="text-xs">
          Live
          <span className="ml-2 h-2 w-2 bg-success rounded-full animate-pulse" />
        </Badge>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto">
        {pendingAlerts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No alerts pending review</p>
          </div>
        ) : (
          pendingAlerts.map((alert) => (
            <button
              key={alert.id}
              onClick={() => onSelectAlert(alert)}
              className={`w-full text-left p-3 md:p-4 rounded-lg border transition-all ${
                selectedAlertId === alert.id
                  ? "border-primary bg-primary/5"
                  : getThreatBgColor(alert.threatLevel) + " hover:border-primary/50"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <Badge className={getThreatBadgeColor(alert.threatLevel)}>{alert.threatLevel}</Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm text-foreground font-medium mb-1">{alert.detectedPattern}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2 font-mono">{alert.userPrompt}</p>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <Badge variant="outline" className="text-xs">
                      {alert.detectionMethod}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {(alert.confidence * 100).toFixed(0)}% confidence
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground flex-shrink-0" />
              </div>
            </button>
          ))
        )}
      </div>
    </Card>
  )
}

"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ActionLog } from "@/lib/types"
import { CheckCircle2, X, Flag, AlertTriangle, User, Clock } from "lucide-react"
import { format } from "date-fns"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ActionHistoryProps {
  actions: ActionLog[]
}

export function ActionHistory({ actions }: ActionHistoryProps) {
  const getActionIcon = (action: string) => {
    switch (action) {
      case "block":
        return <X className="h-4 w-4 text-destructive" />
      case "allow":
        return <CheckCircle2 className="h-4 w-4 text-success" />
      case "flag":
        return <Flag className="h-4 w-4 text-warning" />
      case "escalate":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      default:
        return null
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case "block":
        return "bg-destructive text-destructive-foreground"
      case "allow":
        return "bg-success text-success-foreground"
      case "flag":
        return "bg-warning text-warning-foreground"
      case "escalate":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Action History</h2>
        <Badge variant="outline">{actions.length} actions</Badge>
      </div>

      <ScrollArea className="h-[600px]">
        <div className="space-y-4">
          {actions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No actions recorded yet</p>
            </div>
          ) : (
            actions.map((action) => (
              <div key={action.id} className="p-4 bg-muted/30 rounded-lg border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getActionIcon(action.action)}
                    <Badge className={getActionColor(action.action)}>{action.action.toUpperCase()}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">{action.alertId}</span>
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {action.performedBy}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {format(action.performedAt, "PPp")}
                  </span>
                </div>

                {action.notes && (
                  <div className="bg-background/50 p-3 rounded border border-border">
                    <p className="text-sm text-foreground">{action.notes}</p>
                  </div>
                )}

                {action.aiRecommendationId && (
                  <Badge variant="outline" className="text-xs">
                    AI-Assisted Decision
                  </Badge>
                )}
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </Card>
  )
}

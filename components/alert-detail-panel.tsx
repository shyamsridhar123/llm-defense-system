"use client"

import type { Alert, AIRecommendation } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getThreatBadgeColor } from "@/lib/utils/threat-colors"
import { X, Clock, User, Globe, Shield, AlertTriangle, CheckCircle2, Flag } from "lucide-react"
import { format } from "date-fns"
import { ScrollArea } from "@/components/ui/scroll-area"

interface AlertDetailPanelProps {
  alert: Alert
  recommendation?: AIRecommendation
  onClose: () => void
  onAction: (alertId: string, action: string) => void
}

export function AlertDetailPanel({ alert, recommendation, onClose, onAction }: AlertDetailPanelProps) {
  return (
    <Card className="h-full bg-card border-border flex flex-col">
      <div className="p-6 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-foreground">Alert Details</h2>
          <Badge className={getThreatBadgeColor(alert.threatLevel)}>{alert.threatLevel.toUpperCase()}</Badge>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Alert Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Alert Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Alert ID</p>
                <p className="text-sm font-mono text-foreground">{alert.id}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Session ID</p>
                <p className="text-sm font-mono text-foreground">{alert.sessionId}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Detection Method</p>
                <Badge variant="outline" className="text-xs">
                  {alert.detectionMethod}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Confidence Score</p>
                <p className="text-sm font-semibold text-foreground">{(alert.confidence * 100).toFixed(1)}%</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* User Prompt */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">User Prompt</h3>
            <div className="bg-muted/50 p-4 rounded-lg border border-border">
              <p className="text-sm font-mono text-foreground leading-relaxed">{alert.userPrompt}</p>
            </div>
          </div>

          <Separator />

          {/* Detected Pattern */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Detected Pattern</h3>
            <div className="flex items-start gap-2 bg-destructive/10 p-4 rounded-lg border border-destructive/20">
              <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
              <p className="text-sm text-foreground">{alert.detectedPattern}</p>
            </div>
          </div>

          <Separator />

          {/* Metadata */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Metadata</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Timestamp:</span>
                <span className="text-foreground">{format(alert.timestamp, "PPpp")}</span>
              </div>
              {alert.userId && (
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">User ID:</span>
                  <span className="text-foreground font-mono">{alert.userId}</span>
                </div>
              )}
              {alert.metadata.ipAddress && (
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">IP Address:</span>
                  <span className="text-foreground font-mono">{alert.metadata.ipAddress}</span>
                </div>
              )}
              {alert.metadata.endpoint && (
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Endpoint:</span>
                  <span className="text-foreground font-mono">{alert.metadata.endpoint}</span>
                </div>
              )}
            </div>
          </div>

          {/* AI Recommendation */}
          {recommendation && (
            <>
              <Separator />
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">AI Recommendation</h3>
                <div className="bg-primary/10 p-4 rounded-lg border border-primary/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-primary text-primary-foreground">
                      {recommendation.recommendedAction.toUpperCase()}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Confidence: {(recommendation.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{recommendation.reasoning}</p>

                  {recommendation.alternativeActions.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border space-y-2">
                      <p className="text-xs font-medium text-muted-foreground uppercase">Alternative Actions</p>
                      {recommendation.alternativeActions.map((alt, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <Badge variant="outline" className="text-xs mt-0.5">
                            {alt.action}
                          </Badge>
                          <span className="text-muted-foreground flex-1">{alt.reasoning}</span>
                          <span className="text-xs text-muted-foreground">{(alt.confidence * 100).toFixed(0)}%</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </ScrollArea>

      {/* Action Buttons */}
      <div className="p-6 border-t border-border">
        <div className="grid grid-cols-2 gap-3">
          <Button variant="destructive" className="w-full" onClick={() => onAction(alert.id, "block")}>
            <X className="h-4 w-4 mr-2" />
            Block
          </Button>
          <Button
            variant="default"
            className="w-full bg-success hover:bg-success/90"
            onClick={() => onAction(alert.id, "allow")}
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Allow
          </Button>
          <Button variant="outline" className="w-full bg-transparent" onClick={() => onAction(alert.id, "flag")}>
            <Flag className="h-4 w-4 mr-2" />
            Flag
          </Button>
          <Button variant="outline" className="w-full bg-transparent" onClick={() => onAction(alert.id, "escalate")}>
            <AlertTriangle className="h-4 w-4 mr-2" />
            Escalate
          </Button>
        </div>
      </div>
    </Card>
  )
}

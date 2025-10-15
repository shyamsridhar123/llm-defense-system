"use client"

import { useState } from "react"
import type { Alert, AIRecommendation } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { getThreatBadgeColor } from "@/lib/utils/threat-colors"
import { AlertTriangle, CheckCircle2, Flag, X, Clock, User, Globe, Shield, Sparkles, MessageSquare } from "lucide-react"
import { format } from "date-fns"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ReviewPanelProps {
  alert: Alert
  recommendation?: AIRecommendation
  onAction: (alertId: string, action: string, notes?: string) => void
}

export function ReviewPanel({ alert, recommendation, onAction }: ReviewPanelProps) {
  const [notes, setNotes] = useState("")
  const [selectedAction, setSelectedAction] = useState<string | null>(null)

  const handleSubmit = () => {
    if (selectedAction) {
      onAction(alert.id, selectedAction, notes)
      setNotes("")
      setSelectedAction(null)
    }
  }

  return (
    <Card className="h-full bg-card border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-2">
          <h2 className="text-lg font-semibold text-foreground">Human Review</h2>
          <Badge className={getThreatBadgeColor(alert.threatLevel)}>{alert.threatLevel.toUpperCase()}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">Review the alert and take appropriate action</p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="details">Alert Details</TabsTrigger>
              <TabsTrigger value="recommendation">AI Recommendation</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-6 mt-6">
              {/* Threat Information */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  Threat Information
                </h3>
                <div className="flex items-start gap-2 bg-destructive/10 p-4 rounded-lg border border-destructive/20">
                  <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground mb-1">{alert.detectedPattern}</p>
                    <p className="text-xs text-muted-foreground">
                      Detected by {alert.detectionMethod} with {(alert.confidence * 100).toFixed(1)}% confidence
                    </p>
                  </div>
                </div>
              </div>

              {/* User Prompt */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">User Prompt</h3>
                <div className="bg-muted/50 p-4 rounded-lg border border-border">
                  <p className="text-sm font-mono text-foreground leading-relaxed whitespace-pre-wrap">
                    {alert.userPrompt}
                  </p>
                </div>
              </div>

              {/* Context */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Context</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm p-3 bg-muted/30 rounded-lg">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Time</p>
                      <p className="text-foreground">{format(alert.timestamp, "HH:mm:ss")}</p>
                    </div>
                  </div>
                  {alert.userId && (
                    <div className="flex items-center gap-2 text-sm p-3 bg-muted/30 rounded-lg">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">User</p>
                        <p className="text-foreground font-mono text-xs">{alert.userId}</p>
                      </div>
                    </div>
                  )}
                  {alert.metadata.ipAddress && (
                    <div className="flex items-center gap-2 text-sm p-3 bg-muted/30 rounded-lg">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">IP Address</p>
                        <p className="text-foreground font-mono text-xs">{alert.metadata.ipAddress}</p>
                      </div>
                    </div>
                  )}
                  {alert.metadata.endpoint && (
                    <div className="flex items-center gap-2 text-sm p-3 bg-muted/30 rounded-lg">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Endpoint</p>
                        <p className="text-foreground font-mono text-xs">{alert.metadata.endpoint}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="recommendation" className="space-y-6 mt-6">
              {recommendation ? (
                <>
                  <div className="flex items-start gap-3 bg-primary/10 p-4 rounded-lg border border-primary/20">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <Badge className="bg-primary text-primary-foreground">
                          Recommended: {recommendation.recommendedAction.toUpperCase()}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {(recommendation.confidence * 100).toFixed(0)}% confidence
                        </span>
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">{recommendation.reasoning}</p>
                    </div>
                  </div>

                  {recommendation.alternativeActions.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                        Alternative Actions
                      </h3>
                      <div className="space-y-2">
                        {recommendation.alternativeActions.map((alt, idx) => (
                          <div key={idx} className="p-3 bg-muted/30 rounded-lg border border-border">
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant="outline">{alt.action.toUpperCase()}</Badge>
                              <span className="text-xs text-muted-foreground">
                                {(alt.confidence * 100).toFixed(0)}% confidence
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{alt.reasoning}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">No AI recommendation available for this alert</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>

      {/* Action Section */}
      <div className="p-6 border-t border-border space-y-4">
        <div className="space-y-2">
          <Label htmlFor="notes" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Review Notes
          </Label>
          <Textarea
            id="notes"
            placeholder="Add notes about your decision..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant={selectedAction === "block" ? "destructive" : "outline"}
            className="w-full"
            onClick={() => setSelectedAction("block")}
          >
            <X className="h-4 w-4 mr-2" />
            Block
          </Button>
          <Button
            variant={selectedAction === "allow" ? "default" : "outline"}
            className={selectedAction === "allow" ? "w-full bg-success hover:bg-success/90" : "w-full"}
            onClick={() => setSelectedAction("allow")}
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Allow
          </Button>
          <Button
            variant={selectedAction === "flag" ? "secondary" : "outline"}
            className="w-full"
            onClick={() => setSelectedAction("flag")}
          >
            <Flag className="h-4 w-4 mr-2" />
            Flag
          </Button>
          <Button
            variant={selectedAction === "escalate" ? "secondary" : "outline"}
            className="w-full"
            onClick={() => setSelectedAction("escalate")}
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Escalate
          </Button>
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary/90"
          size="lg"
          disabled={!selectedAction}
          onClick={handleSubmit}
        >
          Submit Decision
        </Button>
      </div>
    </Card>
  )
}

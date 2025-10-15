export type ThreatLevel = "critical" | "high" | "medium" | "low"
export type AlertStatus = "pending" | "reviewing" | "resolved" | "escalated"
export type DetectionMethod = "pattern-matching" | "prompt-shield" | "semantic-similarity" | "slm-judge"
export type ActionType = "block" | "allow" | "flag" | "escalate"

export interface Alert {
  id: string
  timestamp: Date
  threatLevel: ThreatLevel
  status: AlertStatus
  detectionMethod: DetectionMethod
  userPrompt: string
  detectedPattern: string
  confidence: number
  userId?: string
  sessionId: string
  metadata: {
    ipAddress?: string
    userAgent?: string
    endpoint?: string
  }
}

export interface AIRecommendation {
  id: string
  alertId: string
  recommendedAction: ActionType
  reasoning: string
  confidence: number
  alternativeActions: Array<{
    action: ActionType
    reasoning: string
    confidence: number
  }>
  generatedAt: Date
}

export interface ActionLog {
  id: string
  alertId: string
  action: ActionType
  performedBy: string
  performedAt: Date
  notes?: string
  aiRecommendationId?: string
}

export interface SystemMetrics {
  totalAlerts: number
  criticalAlerts: number
  highAlerts: number
  mediumAlerts: number
  lowAlerts: number
  blockedRequests: number
  allowedRequests: number
  averageResponseTime: number
  detectionAccuracy: number
}

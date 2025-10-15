import type { ThreatLevel } from "../types"

export function getThreatColor(level: ThreatLevel): string {
  switch (level) {
    case "critical":
      return "text-destructive"
    case "high":
      return "text-warning"
    case "medium":
      return "text-chart-3"
    case "low":
      return "text-muted-foreground"
  }
}

export function getThreatBgColor(level: ThreatLevel): string {
  switch (level) {
    case "critical":
      return "bg-destructive/10 border-destructive/20"
    case "high":
      return "bg-warning/10 border-warning/20"
    case "medium":
      return "bg-chart-3/10 border-chart-3/20"
    case "low":
      return "bg-muted/50 border-border"
  }
}

export function getThreatBadgeColor(level: ThreatLevel): string {
  switch (level) {
    case "critical":
      return "bg-destructive text-destructive-foreground"
    case "high":
      return "bg-warning text-warning-foreground"
    case "medium":
      return "bg-chart-3 text-background"
    case "low":
      return "bg-muted text-muted-foreground"
  }
}

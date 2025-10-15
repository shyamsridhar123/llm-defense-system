import { Card } from "@/components/ui/card"
import type { SystemMetrics } from "@/lib/types"
import { Shield, AlertTriangle, Activity, CheckCircle2 } from "lucide-react"

interface MetricsOverviewProps {
  metrics: SystemMetrics
}

export function MetricsOverview({ metrics }: MetricsOverviewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Alerts</p>
            <p className="text-3xl font-bold text-foreground mt-1">{metrics.totalAlerts.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-2">Last 24 hours</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Shield className="h-6 w-6 text-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Critical Threats</p>
            <p className="text-3xl font-bold text-destructive mt-1">{metrics.criticalAlerts}</p>
            <p className="text-xs text-muted-foreground mt-2">Requires immediate action</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Detection Accuracy</p>
            <p className="text-3xl font-bold text-success mt-1">{metrics.detectionAccuracy}%</p>
            <p className="text-xs text-muted-foreground mt-2">AI model performance</p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
            <Activity className="h-6 w-6 text-success" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Blocked Requests</p>
            <p className="text-3xl font-bold text-foreground mt-1">{metrics.blockedRequests}</p>
            <p className="text-xs text-success mt-2">
              {((metrics.blockedRequests / metrics.totalAlerts) * 100).toFixed(1)}% of total
            </p>
          </div>
          <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6 text-foreground" />
          </div>
        </div>
      </Card>
    </div>
  )
}

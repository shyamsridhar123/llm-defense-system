import { DashboardHeader } from "@/components/dashboard-header"
import { Navigation } from "@/components/navigation"
import { MetricsOverview } from "@/components/metrics-overview"
import { ThreatTimeline } from "@/components/threat-timeline"
import { AlertDistributionChart } from "@/components/alert-distribution-chart"
import { AttackVectorChart } from "@/components/attack-vector-chart"
import { DetectionMethodChart } from "@/components/detection-method-chart"
import { ResponseTimeChart } from "@/components/response-time-chart"
import { mockAlerts, mockMetrics } from "@/lib/mock-data"

export default function HomePage() {
  const criticalAlerts = mockAlerts.filter((a) => a.threatLevel === "critical" && a.status === "pending").length

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader criticalAlerts={criticalAlerts} />
      <Navigation />

      <main className="p-4 md:p-6 space-y-4 md:space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">System Overview</h2>
          <p className="text-muted-foreground">
            Real-time monitoring of LLM prompt injection attempts and security threats
          </p>
        </div>

        <MetricsOverview metrics={mockMetrics} />

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
          <div className="xl:col-span-2">
            <ThreatTimeline alerts={mockAlerts} />
          </div>
          <AlertDistributionChart metrics={mockMetrics} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
          <AttackVectorChart />
          <DetectionMethodChart />
          <ResponseTimeChart />
        </div>
      </main>
    </div>
  )
}

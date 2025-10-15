import { DashboardHeader } from "@/components/dashboard-header"
import { Navigation } from "@/components/navigation"
import { AIInsightsPanel } from "@/components/ai-insights-panel"
import { RecommendationComparison } from "@/components/recommendation-comparison"
import { AlertDistributionChart } from "@/components/alert-distribution-chart"
import { mockAlerts, mockRecommendations, mockMetrics } from "@/lib/mock-data"

export default function InsightsPage() {
  const criticalAlerts = mockAlerts.filter((a) => a.threatLevel === "critical" && a.status === "pending").length

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader criticalAlerts={criticalAlerts} />
      <Navigation />

      <main className="p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">AI-Powered Insights</h2>
          <p className="text-muted-foreground">Advanced analytics and recommendations powered by machine learning</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AIInsightsPanel metrics={mockMetrics} />
          <RecommendationComparison recommendations={mockRecommendations} />
        </div>

        <AlertDistributionChart metrics={mockMetrics} />
      </main>
    </div>
  )
}

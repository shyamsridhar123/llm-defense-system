import { DashboardHeader } from "@/components/dashboard-header"
import { Navigation } from "@/components/navigation"
import { PipelineHealthStatus } from "@/components/pipeline-health-status"
import { OperatorPerformance } from "@/components/operator-performance"
import { WorkflowBottlenecks } from "@/components/workflow-bottlenecks"
import { ActionHistory } from "@/components/action-history"
import { mockAlerts, mockActionLogs } from "@/lib/mock-data"

export default function WorkflowPage() {
  const criticalAlerts = mockAlerts.filter((a) => a.threatLevel === "critical" && a.status === "pending").length

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader criticalAlerts={criticalAlerts} />
      <Navigation />

      <main className="p-4 md:p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Operations Center</h2>
          <p className="text-muted-foreground">
            Monitor pipeline health, operator performance, and manage security operations
          </p>
        </div>

        {/* Pipeline Health - Top Priority */}
        <PipelineHealthStatus />

        {/* Bottlenecks & Insights */}
        <WorkflowBottlenecks />

        {/* Action History with Filters */}
        <ActionHistory actions={mockActionLogs} />
      </main>
    </div>
  )
}

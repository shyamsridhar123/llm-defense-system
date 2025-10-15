import { DashboardHeader } from "@/components/dashboard-header"
import { Navigation } from "@/components/navigation"
import { ActionHistory } from "@/components/action-history"
import { WorkflowStats } from "@/components/workflow-stats"
import { mockAlerts, mockActionLogs } from "@/lib/mock-data"

export default function WorkflowPage() {
  const criticalAlerts = mockAlerts.filter((a) => a.threatLevel === "critical" && a.status === "pending").length

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader criticalAlerts={criticalAlerts} />
      <Navigation />

      <main className="p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Action Workflow</h2>
          <p className="text-muted-foreground">Track and analyze security actions taken by your team</p>
        </div>

        <WorkflowStats actions={mockActionLogs} />

        <ActionHistory actions={mockActionLogs} />
      </main>
    </div>
  )
}

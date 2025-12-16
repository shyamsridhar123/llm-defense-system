import { DashboardHeader } from "@/components/dashboard-header"
import { Navigation } from "@/components/navigation"
import { ActionHistory } from "@/components/action-history"
import { DefenseLayerFlow } from "@/components/defense-layer-flow"
import { DetectionPipeline } from "@/components/detection-pipeline"
import { StagePerformance } from "@/components/stage-performance"
import { mockAlerts, mockActionLogs } from "@/lib/mock-data"

export default function WorkflowPage() {
  const criticalAlerts = mockAlerts.filter((a) => a.threatLevel === "critical" && a.status === "pending").length

  const totalProcessed = 1247
  const blocked = 156
  const humanReview = 89
  const allowed = 1002

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader criticalAlerts={criticalAlerts} />
      <Navigation />

      <main className="p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Action Workflow</h2>
          <p className="text-muted-foreground">
            Track and analyze security actions through the multi-layer defense system
          </p>
        </div>

        <DefenseLayerFlow
          totalProcessed={totalProcessed}
          blocked={blocked}
          humanReview={humanReview}
          allowed={allowed}
        />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <DetectionPipeline />
          <StagePerformance />
        </div>

        <ActionHistory actions={mockActionLogs} />
      </main>
    </div>
  )
}

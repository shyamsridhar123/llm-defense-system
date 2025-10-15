"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Navigation } from "@/components/navigation"
import { AlertTable } from "@/components/alert-table"
import { AlertDetailPanel } from "@/components/alert-detail-panel"
import { mockAlerts, mockRecommendations } from "@/lib/mock-data"
import type { Alert } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export default function AlertsPage() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null)
  const { toast } = useToast()
  const criticalAlerts = mockAlerts.filter((a) => a.threatLevel === "critical" && a.status === "pending").length

  const handleAction = (alertId: string, action: string) => {
    toast({
      title: "Action Recorded",
      description: `Alert ${alertId} has been ${action === "block" ? "blocked" : action === "allow" ? "allowed" : action === "flag" ? "flagged" : "escalated"}.`,
    })
    setSelectedAlert(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader criticalAlerts={criticalAlerts} />
      <Navigation />

      <main className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">Alert Management</h2>
          <p className="text-muted-foreground">Review and take action on detected security threats</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={selectedAlert ? "lg:col-span-2" : "lg:col-span-3"}>
            <AlertTable alerts={mockAlerts} onSelectAlert={setSelectedAlert} />
          </div>

          {selectedAlert && (
            <div className="lg:col-span-1">
              <AlertDetailPanel
                alert={selectedAlert}
                recommendation={mockRecommendations.find((r) => r.alertId === selectedAlert.id)}
                onClose={() => setSelectedAlert(null)}
                onAction={handleAction}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

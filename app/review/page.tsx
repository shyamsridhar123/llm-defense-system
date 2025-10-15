"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Navigation } from "@/components/navigation"
import { ReviewQueue } from "@/components/review-queue"
import { ReviewPanel } from "@/components/review-panel"
import { mockAlerts, mockRecommendations } from "@/lib/mock-data"
import type { Alert } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export default function ReviewPage() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(mockAlerts[0])
  const { toast } = useToast()
  const criticalAlerts = mockAlerts.filter((a) => a.threatLevel === "critical" && a.status === "pending").length

  const handleAction = (alertId: string, action: string, notes?: string) => {
    toast({
      title: "Decision Recorded",
      description: `Alert ${alertId} has been ${action === "block" ? "blocked" : action === "allow" ? "allowed" : action === "flag" ? "flagged" : "escalated"}.`,
    })

    // Move to next alert in queue
    const currentIndex = mockAlerts.findIndex((a) => a.id === alertId)
    const nextAlert = mockAlerts[currentIndex + 1] || mockAlerts[0]
    setSelectedAlert(nextAlert)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <DashboardHeader criticalAlerts={criticalAlerts} />
      <Navigation />

      <main className="flex-1 p-4 md:p-6 overflow-hidden">
        <div className="mb-4 md:mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">Human-in-the-Loop Review</h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Review flagged alerts and make informed decisions with AI assistance
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 h-[calc(100%-5rem)] md:h-[calc(100%-6rem)]">
          <div className="lg:col-span-1 h-full overflow-hidden">
            <ReviewQueue alerts={mockAlerts} onSelectAlert={setSelectedAlert} selectedAlertId={selectedAlert?.id} />
          </div>

          <div className="lg:col-span-2 h-full overflow-hidden">
            {selectedAlert ? (
              <ReviewPanel
                alert={selectedAlert}
                recommendation={mockRecommendations.find((r) => r.alertId === selectedAlert.id)}
                onAction={handleAction}
              />
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                Select an alert to review
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, AlertTriangle, Clock, ArrowRight, Activity } from "lucide-react"
import Link from "next/link"

export function PipelineHealthStatus() {
  const pipelineHealth = {
    status: "healthy", // healthy | degraded | critical
    queueDepth: 89,
    avgProcessingTime: 245,
    activeOperators: 3,
    totalOperators: 5,
  }

  const stages = [
    {
      name: "Detection",
      status: "healthy",
      throughput: "487 req/min",
      latency: "145ms",
    },
    {
      name: "Human Review",
      status: "warning",
      throughput: "89 pending",
      latency: "Avg 18s",
    },
    {
      name: "Processing",
      status: "healthy",
      throughput: "1,002 req/hr",
      latency: "555ms",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "bg-[#54B848]/10 text-[#54B848] border-[#54B848]/20"
      case "warning":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
      case "critical":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return <CheckCircle2 className="h-5 w-5 text-[#54B848]" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-destructive" />
      default:
        return <Activity className="h-5 w-5" />
    }
  }

  const timeEstimate =
    pipelineHealth.queueDepth > 0
      ? ((pipelineHealth.queueDepth * 18) / 60).toFixed(1) // 18s avg per review
      : 0

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-[#54B848]/10 flex items-center justify-center">
            {getStatusIcon(pipelineHealth.status)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Pipeline Health</h3>
            <Badge className={getStatusColor(pipelineHealth.status)}>
              {pipelineHealth.status === "healthy" ? "All Systems Operational" : "Review Queue High"}
            </Badge>
          </div>
        </div>

        <Link href="/review">
          <Button className="bg-[#54B848] hover:bg-[#54B848]/90 text-white">
            Go to Review Queue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-muted/30 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground mb-1">Queue Depth</p>
          <p className="text-2xl font-bold text-foreground">{pipelineHealth.queueDepth}</p>
          <p className="text-xs text-muted-foreground mt-1">~{timeEstimate}h backlog</p>
        </div>

        <div className="p-4 bg-muted/30 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground mb-1">Avg Processing</p>
          <p className="text-2xl font-bold text-foreground">{pipelineHealth.avgProcessingTime}ms</p>
          <p className="text-xs text-[#54B848] mt-1">Within target</p>
        </div>

        <div className="p-4 bg-muted/30 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground mb-1">Active Operators</p>
          <p className="text-2xl font-bold text-foreground">
            {pipelineHealth.activeOperators}/{pipelineHealth.totalOperators}
          </p>
          <p className="text-xs text-muted-foreground mt-1">On duty now</p>
        </div>

        <div className="p-4 bg-muted/30 rounded-lg border border-border">
          <div className="flex items-center gap-1 mb-1">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Time to Clear</p>
          </div>
          <p className="text-2xl font-bold text-foreground">{timeEstimate}h</p>
          <p className="text-xs text-muted-foreground mt-1">At current rate</p>
        </div>
      </div>

      {/* Stage Status */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-foreground">Stage Status</h4>
        {stages.map((stage) => (
          <div
            key={stage.name}
            className="flex items-center justify-between p-3 bg-muted/20 rounded-lg border border-border"
          >
            <div className="flex items-center gap-3">
              {getStatusIcon(stage.status)}
              <div>
                <p className="text-sm font-semibold text-foreground">{stage.name}</p>
                <p className="text-xs text-muted-foreground">{stage.throughput}</p>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="outline" className="text-xs">
                {stage.latency}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

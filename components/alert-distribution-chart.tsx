"use client"

import { Card } from "@/components/ui/card"
import type { SystemMetrics } from "@/lib/types"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface AlertDistributionChartProps {
  metrics: SystemMetrics
}

export function AlertDistributionChart({ metrics }: AlertDistributionChartProps) {
  const data = [
    { name: "Critical", value: metrics.criticalAlerts },
    { name: "High", value: metrics.highAlerts },
    { name: "Medium", value: metrics.mediumAlerts },
    { name: "Low", value: metrics.lowAlerts },
  ]

  const getBarColor = (name: string) => {
    switch (name) {
      case "Critical":
        return "#dc2626" // red for critical alerts
      case "High":
        return "#d97706" // amber for high alerts
      case "Medium":
        return "#54B848" // Contoso primary green
      case "Low":
        return "#86efac" // light green
      default:
        return "#54B848"
    }
  }

  return (
    <Card className="p-4 bg-card border-border h-full">
      <h2 className="text-lg font-semibold text-foreground mb-4">Alert Distribution</h2>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: "12px" }} />
          <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              color: "#1f2937",
            }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Bar
                key={`bar-${index}`}
                dataKey="value"
                fill={getBarColor(entry.name)}
                radius={[8, 8, 0, 0]}
                data={[entry]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}

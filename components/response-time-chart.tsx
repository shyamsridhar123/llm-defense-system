"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

export function ResponseTimeChart() {
  const data = [
    { time: "00:00", avgResponse: 45, p95Response: 120, p99Response: 250 },
    { time: "04:00", avgResponse: 38, p95Response: 95, p99Response: 180 },
    { time: "08:00", avgResponse: 52, p95Response: 145, p99Response: 320 },
    { time: "12:00", avgResponse: 68, p95Response: 180, p99Response: 420 },
    { time: "16:00", avgResponse: 75, p95Response: 195, p99Response: 450 },
    { time: "20:00", avgResponse: 58, p95Response: 150, p99Response: 340 },
  ]

  return (
    <Card className="p-4 bg-card border-border h-full">
      <h2 className="text-lg font-semibold text-foreground mb-4">Response Time Trends (ms)</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="time" stroke="#6b7280" style={{ fontSize: "12px" }} />
          <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              color: "#1f2937",
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="avgResponse"
            stroke="#54B848"
            name="Avg Response"
            strokeWidth={2}
            dot={{ fill: "#54B848" }}
          />
          <Line
            type="monotone"
            dataKey="p95Response"
            stroke="#35B234"
            name="P95"
            strokeWidth={2}
            dot={{ fill: "#35B234" }}
          />
          <Line
            type="monotone"
            dataKey="p99Response"
            stroke="#22c55e"
            name="P99"
            strokeWidth={2}
            dot={{ fill: "#22c55e" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}

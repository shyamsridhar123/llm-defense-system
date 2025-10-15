"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

export function StagePerformance() {
  const data = [
    {
      stage: "Input Preprocessing",
      avgTime: 12,
      p95Time: 18,
      p99Time: 25,
    },
    {
      stage: "Content Filter",
      avgTime: 145,
      p95Time: 220,
      p99Time: 310,
    },
    {
      stage: "Decision Engine",
      avgTime: 8,
      p95Time: 12,
      p99Time: 18,
    },
    {
      stage: "Human Review",
      avgTime: 18000,
      p95Time: 45000,
      p99Time: 120000,
    },
    {
      stage: "Task Analysis",
      avgTime: 89,
      p95Time: 145,
      p99Time: 210,
    },
    {
      stage: "Planning",
      avgTime: 67,
      p95Time: 98,
      p99Time: 145,
    },
    {
      stage: "Execution",
      avgTime: 234,
      p95Time: 456,
      p99Time: 678,
    },
  ]

  const formatTime = (ms: number) => {
    if (ms >= 1000) return `${(ms / 1000).toFixed(1)}s`
    return `${ms}ms`
  }

  return (
    <Card className="p-6 bg-card border-border">
      <h3 className="text-lg font-semibold text-foreground mb-6">Stage Performance Metrics</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="stage" angle={-45} textAnchor="end" height={100} tick={{ fill: "#6b7280", fontSize: 12 }} />
          <YAxis
            tick={{ fill: "#6b7280" }}
            label={{ value: "Response Time (ms)", angle: -90, position: "insideLeft", fill: "#6b7280" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              color: "#1f2937",
            }}
            formatter={(value: number) => formatTime(value)}
          />
          <Legend />
          <Bar dataKey="avgTime" fill="#54B848" name="Avg Time" />
          <Bar dataKey="p95Time" fill="#35B234" name="P95 Time" />
          <Bar dataKey="p99Time" fill="#7BC96F" name="P99 Time" />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-3 bg-muted/30 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground">Total Avg Latency</p>
          <p className="text-xl font-bold text-foreground">555ms</p>
        </div>
        <div className="p-3 bg-muted/30 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground">Fastest Stage</p>
          <p className="text-xl font-bold text-foreground">Decision (8ms)</p>
        </div>
        <div className="p-3 bg-muted/30 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground">Slowest Stage</p>
          <p className="text-xl font-bold text-foreground">Content Filter (145ms)</p>
        </div>
        <div className="p-3 bg-muted/30 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground">Throughput</p>
          <p className="text-xl font-bold text-foreground">1,247/hr</p>
        </div>
      </div>
    </Card>
  )
}

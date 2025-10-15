"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Clock } from "lucide-react"

export function StagePerformance() {
  const automatedStages = [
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
    <div className="space-y-4">
      <Card className="p-4 bg-card border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Automated Stage Performance</h3>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={automatedStages}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="stage" angle={-45} textAnchor="end" height={80} tick={{ fill: "#6b7280", fontSize: 11 }} />
            <YAxis
              tick={{ fill: "#6b7280", fontSize: 11 }}
              label={{ value: "ms", angle: -90, position: "insideLeft", fill: "#6b7280" }}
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
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Bar dataKey="avgTime" fill="#54B848" name="Avg" radius={[4, 4, 0, 0]} />
            <Bar dataKey="p95Time" fill="#35B234" name="P95" radius={[4, 4, 0, 0]} />
            <Bar dataKey="p99Time" fill="#7BC96F" name="P99" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 bg-card border-border">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-primary" />
            <p className="text-xs text-muted-foreground">Automated Pipeline</p>
          </div>
          <p className="text-2xl font-bold text-foreground">555ms</p>
          <p className="text-xs text-muted-foreground mt-1">Avg total latency</p>
        </Card>

        <Card className="p-4 bg-card border-border">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-primary" />
            <p className="text-xs text-muted-foreground">Human Review</p>
          </div>
          <p className="text-2xl font-bold text-foreground">18s</p>
          <p className="text-xs text-muted-foreground mt-1">Avg review time</p>
        </Card>

        <Card className="p-4 bg-card border-border">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-primary" />
            <p className="text-xs text-muted-foreground">Fastest Stage</p>
          </div>
          <p className="text-2xl font-bold text-foreground">8ms</p>
          <p className="text-xs text-muted-foreground mt-1">Decision Engine</p>
        </Card>

        <Card className="p-4 bg-card border-border">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-primary" />
            <p className="text-xs text-muted-foreground">Throughput</p>
          </div>
          <p className="text-2xl font-bold text-foreground">1,247</p>
          <p className="text-xs text-muted-foreground mt-1">Requests/hour</p>
        </Card>
      </div>
    </div>
  )
}

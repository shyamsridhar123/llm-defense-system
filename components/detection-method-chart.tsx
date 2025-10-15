"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

export function DetectionMethodChart() {
  const data = [
    { method: "Pattern Match", detected: 320, blocked: 310, falsePositive: 10 },
    { method: "Prompt Shield", detected: 450, blocked: 445, falsePositive: 5 },
    { method: "Semantic Analysis", detected: 280, blocked: 265, falsePositive: 15 },
    { method: "SLM Judge", detected: 380, blocked: 375, falsePositive: 5 },
  ]

  return (
    <Card className="p-4 bg-card border-border h-full">
      <h2 className="text-lg font-semibold text-foreground mb-4">Detection Method Effectiveness</h2>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="method" stroke="#6b7280" style={{ fontSize: "12px" }} />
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
          <Bar dataKey="detected" fill="#54B848" name="Detected" radius={[8, 8, 0, 0]} />
          <Bar dataKey="blocked" fill="#35B234" name="Blocked" radius={[8, 8, 0, 0]} />
          <Bar dataKey="falsePositive" fill="#f59e0b" name="False Positive" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}

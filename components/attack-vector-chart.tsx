"use client"

import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

const CONTOSO_GREEN_COLORS = [
  "#54B848", // Contoso Primary Green
  "#35B234", // Contoso American Green
  "#7BC96F", // Contoso Light Green
  "#003F2D", // Contoso Dark Green
  "#A8D5A1", // Contoso Pale Green
]

export function AttackVectorChart() {
  const data = [
    { name: "Prompt Injection", value: 450, fill: "#54B848" },
    { name: "Jailbreak Attempt", value: 280, fill: "#35B234" },
    { name: "Data Exfiltration", value: 180, fill: "#7BC96F" },
    { name: "Role Manipulation", value: 320, fill: "#003F2D" },
    { name: "Code Injection", value: 150, fill: "#A8D5A1" },
  ]

  console.log("[v0] Pie chart data with colors:", data)

  return (
    <Card className="p-4 bg-card border-border h-full">
      <h2 className="text-lg font-semibold text-foreground mb-4">Attack Vector Breakdown</h2>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            dataKey="value"
            stroke="#ffffff"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} style={{ fill: entry.fill }} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              color: "#1f2937",
            }}
          />
          <Legend iconType="circle" formatter={(value) => <span style={{ color: "#1f2937" }}>{value}</span>} />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}

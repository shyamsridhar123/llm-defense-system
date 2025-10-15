"use client"

import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

const COLORS = ["#54B848", "#35B234", "#7BC96F", "#A8D5A1", "#C8E6C9"]

export function AttackVectorChart() {
  const data = [
    { name: "Prompt Injection", value: 450 },
    { name: "Jailbreak Attempt", value: 280 },
    { name: "Data Exfiltration", value: 180 },
    { name: "Role Manipulation", value: 320 },
    { name: "Code Injection", value: 150 },
  ]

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
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
          <Legend
            iconType="circle"
            formatter={(value, entry: any) => <span style={{ color: "#1f2937" }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}

"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Scan, Brain, Scale } from "lucide-react"

interface DetectionMethod {
  name: string
  icon: any
  detected: number
  falsePositives: number
  accuracy: number
  avgConfidence: number
}

export function DetectionPipeline() {
  const methods: DetectionMethod[] = [
    {
      name: "Pattern Matching",
      icon: Scan,
      detected: 342,
      falsePositives: 18,
      accuracy: 94.7,
      avgConfidence: 87.3,
    },
    {
      name: "Prompt Shield",
      icon: Shield,
      detected: 156,
      falsePositives: 3,
      accuracy: 98.1,
      avgConfidence: 96.2,
    },
    {
      name: "Semantic Analysis",
      icon: Brain,
      detected: 289,
      falsePositives: 24,
      accuracy: 91.7,
      avgConfidence: 84.5,
    },
    {
      name: "SLM Judge",
      icon: Scale,
      detected: 203,
      falsePositives: 12,
      accuracy: 94.1,
      avgConfidence: 89.8,
    },
  ]

  return (
    <Card className="p-6 bg-card border-border">
      <h3 className="text-lg font-semibold text-foreground mb-6">Detection Pipeline Performance</h3>

      <div className="space-y-4">
        {methods.map((method) => {
          const Icon = method.icon
          return (
            <div key={method.name} className="p-4 bg-muted/30 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{method.name}</h4>
                    <p className="text-xs text-muted-foreground">{method.detected} threats detected</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                  {method.accuracy}% accurate
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-3">
                <div>
                  <p className="text-xs text-muted-foreground">Avg Confidence</p>
                  <p className="text-lg font-bold text-foreground">{method.avgConfidence}%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">False Positives</p>
                  <p className="text-lg font-bold text-foreground">{method.falsePositives}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">True Positives</p>
                  <p className="text-lg font-bold text-foreground">{method.detected - method.falsePositives}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

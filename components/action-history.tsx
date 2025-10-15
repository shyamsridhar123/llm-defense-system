"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ActionLog } from "@/lib/types"
import { CheckCircle2, X, Flag, AlertTriangle, User, Clock, Search, Filter } from "lucide-react"
import { format } from "date-fns"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ActionHistoryProps {
  actions: ActionLog[]
}

export function ActionHistory({ actions }: ActionHistoryProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterAction, setFilterAction] = useState<string>("all")
  const [filterOperator, setFilterOperator] = useState<string>("all")

  // Get unique operators
  const operators = Array.from(new Set(actions.map((a) => a.performedBy)))

  // Filter actions
  const filteredActions = actions.filter((action) => {
    const matchesSearch =
      searchTerm === "" ||
      action.alertId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.performedBy.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesAction = filterAction === "all" || action.action === filterAction
    const matchesOperator = filterOperator === "all" || action.performedBy === filterOperator

    return matchesSearch && matchesAction && matchesOperator
  })

  const getActionIcon = (action: string) => {
    switch (action) {
      case "block":
        return <X className="h-4 w-4 text-destructive" />
      case "allow":
        return <CheckCircle2 className="h-4 w-4 text-success" />
      case "flag":
        return <Flag className="h-4 w-4 text-warning" />
      case "escalate":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      default:
        return null
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case "block":
        return "bg-destructive text-destructive-foreground"
      case "allow":
        return "bg-success text-success-foreground"
      case "flag":
        return "bg-warning text-warning-foreground"
      case "escalate":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Action History</h2>
        <Badge variant="outline">{filteredActions.length} of {actions.length} actions</Badge>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by alert ID, operator, or notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={filterAction} onValueChange={setFilterAction}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actions</SelectItem>
            <SelectItem value="block">Block</SelectItem>
            <SelectItem value="allow">Allow</SelectItem>
            <SelectItem value="flag">Flag</SelectItem>
            <SelectItem value="escalate">Escalate</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterOperator} onValueChange={setFilterOperator}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by operator" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Operators</SelectItem>
            {operators.map((operator) => (
              <SelectItem key={operator} value={operator}>
                {operator}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Clear Filters */}
      {(searchTerm || filterAction !== "all" || filterOperator !== "all") && (
        <div className="mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchTerm("")
              setFilterAction("all")
              setFilterOperator("all")
            }}
          >
            <X className="mr-2 h-4 w-4" />
            Clear Filters
          </Button>
        </div>
      )}

      <ScrollArea className="h-[600px]">
        <div className="space-y-4">
          {filteredActions.length === 0 ? (
            <div className="text-center py-12">
              <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No actions match your filters</p>
            </div>
          ) : (
            filteredActions.map((action) => (
              <div key={action.id} className="p-4 bg-muted/30 rounded-lg border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getActionIcon(action.action)}
                    <Badge className={getActionColor(action.action)}>{action.action.toUpperCase()}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">{action.alertId}</span>
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {action.performedBy}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {format(action.performedAt, "PPp")}
                  </span>
                </div>

                {action.notes && (
                  <div className="bg-background/50 p-3 rounded border border-border">
                    <p className="text-sm text-foreground">{action.notes}</p>
                  </div>
                )}

                {action.aiRecommendationId && (
                  <Badge variant="outline" className="text-xs">
                    AI-Assisted Decision
                  </Badge>
                )}
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </Card>
  )
}

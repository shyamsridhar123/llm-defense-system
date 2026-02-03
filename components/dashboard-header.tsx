import { Bell, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface DashboardHeaderProps {
  criticalAlerts: number
}

export function DashboardHeader({ criticalAlerts }: DashboardHeaderProps) {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 md:px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 md:gap-3">
            <Image src="/shield-logo.jpg" alt="LLM Defense" width={40} height={40} className="h-8 w-8 md:h-10 md:w-10 rounded" />
            <div className="flex flex-col">
              <h1 className="text-base md:text-xl font-semibold text-foreground">LLM Security Command Center</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Multi-Layer Defense System</p>
            </div>
          </div>
          {criticalAlerts > 0 && (
            <Badge variant="destructive" className="animate-pulse">
              {criticalAlerts} Critical
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            {criticalAlerts > 0 && (
              <span className="absolute top-1 right-1 h-2 w-2 bg-destructive rounded-full animate-pulse" />
            )}
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}

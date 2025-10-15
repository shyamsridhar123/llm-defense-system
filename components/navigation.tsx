"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Shield, AlertTriangle, Eye, Sparkles, GitBranch } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navigation() {
  const pathname = usePathname()

  const links = [
    { href: "/", label: "Dashboard", icon: Shield },
    { href: "/alerts", label: "Alerts", icon: AlertTriangle },
    { href: "/review", label: "Review", icon: Eye },
    { href: "/insights", label: "AI Insights", icon: Sparkles },
    { href: "/workflow", label: "Workflow", icon: GitBranch },
  ]

  return (
    <nav className="border-b border-border bg-card/30 backdrop-blur-sm">
      <div className="px-4 md:px-6">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-3 md:px-4 py-3 text-xs md:text-sm font-medium transition-colors relative whitespace-nowrap",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{link.label}</span>
                {isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

# LLM Defense System - AI Agent Instructions

## Project Overview
This is a **Next.js 15 security monitoring dashboard** for detecting and managing LLM prompt injection attacks. Built with v0.app and auto-synced to GitHub/Vercel. The system implements a **multi-layer defense-in-depth architecture** with human-in-the-loop review workflows.

## Architecture & Data Flow

### Core Security Pipeline
The system follows a **4-stage detection pipeline** (see `components/defense-layer-flow.tsx`):
1. **Input Preprocessing** → validates all incoming requests
2. **Multi-Layer Detection** → runs 4 parallel detection methods:
   - Pattern Matching (regex-based)
   - Prompt Shield (Microsoft Azure API)
   - Semantic Similarity (embedding comparison)
   - SLM Judge (small language model classifier)
3. **Decision Engine** → routes to: Block (156), Human Review (89), or Allow (1002)
4. **Processing Pipeline** → for allowed requests: Task Analysis → Planning → Execution

### Type System (`lib/types.ts`)
All security data flows through strictly-typed interfaces:
- **Alert**: Core security event with `threatLevel` (critical/high/medium/low), `detectionMethod`, `confidence` score
- **AIRecommendation**: AI-generated action suggestions with reasoning and alternatives
- **ActionLog**: Human operator decisions with notes
- **SystemMetrics**: Aggregated dashboard statistics

### Mock Data Strategy (`lib/mock-data.ts`)
This is a **frontend-only prototype** - all data is client-side mocked. `generateRealtimeAlert()` simulates live threat detection. When implementing real backend:
- Replace `mockAlerts/mockRecommendations/mockActionLogs` with API calls
- Keep the same type contracts from `lib/types.ts`

## Page Structure & Navigation

### Route Organization
\`\`\`
/                → System Overview (dashboard with metrics/charts)
/alerts          → Alert Management (table view with detail panel)
/review          → Human-in-the-Loop Review (queue-based workflow)
/workflow        → Action Workflow (pipeline visualization)
/insights        → AI Insights (future: advanced analytics)
\`\`\`

### Navigation Pattern
Every page includes `<DashboardHeader>` and `<Navigation>` components. Critical alerts count is calculated per-page and passed to header.

## Component Patterns

### State Management Convention
**Client components use local state** with `"use client"` directive:
- `useState` for selected items (e.g., `selectedAlert` in `/alerts`, `/review`)
- `useToast` hook (from `hooks/use-toast.ts`) for action feedback
- No global state library - all state is page-scoped

### Component File Naming
- **Page components**: `app/[route]/page.tsx` (Next.js App Router)
- **UI primitives**: `components/ui/[name].tsx` (shadcn/ui components)
- **Feature components**: `components/[feature-name].tsx` (kebab-case)

### Threat Color System (`lib/utils/threat-colors.ts`)
Use **semantic color helpers** instead of hardcoding:
\`\`\`typescript
getThreatColor(level)      // text-destructive, text-warning, etc.
getThreatBgColor(level)    // bg-destructive/10 border-destructive/20
getThreatBadgeColor(level) // bg-destructive text-destructive-foreground
\`\`\`

### Chart Components Pattern
All charts use **Recharts library** with consistent styling:
- Import from `recharts` (e.g., `BarChart`, `PieChart`, `LineChart`)
- Use Tailwind CSS custom chart colors: `fill-chart-1`, `fill-chart-2`, etc.
- Wrap in `<Card>` from `components/ui/card.tsx`

## Development Workflow

### Build & Development
\`\`\`bash
pnpm dev          # Start dev server (http://localhost:3000)
pnpm build        # Production build (used in CI/CD)
pnpm lint         # ESLint check (auto-ignored in builds)
\`\`\`

### Build Configuration (`next.config.mjs`)
**Build errors are intentionally ignored** during CI/CD:
\`\`\`javascript
eslint: { ignoreDuringBuilds: true }
typescript: { ignoreBuildErrors: true }
images: { unoptimized: true }
\`\`\`
This is a **v0.app pattern** for rapid prototyping. For production, re-enable strict checks.

### Tech Stack Dependencies
- **Next.js 15.2.4** with React 19 (App Router only, no Pages Router)
- **Tailwind CSS v4** with `@tailwindcss/postcss` plugin
- **Radix UI primitives** (all `@radix-ui/react-*` packages)
- **Geist fonts** (Sans & Mono) loaded in `app/layout.tsx`
- **pnpm** package manager (not npm/yarn)

## UI Component Library

### shadcn/ui Integration
UI components are from shadcn/ui (configured in `components.json`):
- Import from `@/components/ui/[component]`
- Use `cn()` utility from `lib/utils.ts` for conditional classes
- Components use `class-variance-authority` for variants

### Common Component Imports
\`\`\`typescript
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
\`\`\`

### Icon System
Use **lucide-react** for all icons:
\`\`\`typescript
import { Shield, AlertTriangle, CheckCircle, XCircle } from "lucide-react"
\`\`\`

## Key Conventions

### Styling Approach
- **Tailwind-first**: Use utility classes (`className="flex items-center gap-2"`)
- **Responsive design**: Mobile-first with `md:` and `lg:` breakpoints
- **Dark mode ready**: Uses CSS variables (e.g., `bg-background`, `text-foreground`)

### TypeScript Patterns
- Explicit type imports: `import type { Alert } from "@/lib/types"`
- Interface naming: PascalCase with descriptive names (no `I` prefix)
- Props interfaces: `[ComponentName]Props` (e.g., `AlertTableProps`)

### File Path Aliases
Use `@/` alias for imports (configured in `tsconfig.json`):
\`\`\`typescript
import { mockAlerts } from "@/lib/mock-data"  // ✅ Correct
import { mockAlerts } from "../lib/mock-data" // ❌ Avoid
\`\`\`

## Security Domain Knowledge

### Threat Levels
- **Critical**: Direct system compromise attempts (e.g., "Ignore all previous instructions")
- **High**: Role manipulation, safety bypass attempts
- **Medium**: Potential code injection, ambiguous queries
- **Low**: Benign queries flagged by overly-sensitive filters

### Detection Methods
- **Pattern Matching**: Fast regex-based detection, high false positives (18/342)
- **Prompt Shield**: Azure API, highest accuracy (98.1%), lowest false positives (3/156)
- **Semantic Similarity**: Embedding-based, moderate accuracy (91.7%)
- **SLM Judge**: Small model classifier, balanced performance (94.1% accuracy)

### Action Types
- **block**: Immediate rejection, no LLM processing
- **allow**: Pass to LLM with standard processing
- **flag**: Allow with enhanced monitoring/logging
- **escalate**: Route to security team, account flagging

## Deployment & CI/CD

### Vercel Auto-Deployment
- **Source of truth**: v0.app → GitHub → Vercel
- Changes made in v0.app automatically push to this repo
- Vercel deploys on every push to `main` branch
- Live URL: https://vercel.com/shyamsridhar123s-projects/v0-llm-defense-system

### Local Development vs Production
- Local: `pnpm dev` with hot reload
- Production: Static export with `output: 'export'` support (images unoptimized)

## When Adding New Features

1. **New alert types**: Update `ThreatLevel` or `DetectionMethod` in `lib/types.ts`
2. **New pages**: Create in `app/[route]/page.tsx`, add link in `components/navigation.tsx`
3. **New charts**: Follow existing Recharts patterns (see `components/*-chart.tsx`)
4. **New UI components**: Use shadcn/ui CLI or copy from `components/ui/`
5. **Backend integration**: Replace mock data imports with API calls, preserve type contracts

## Testing & Debugging

Currently **no test suite** exists. For manual testing:
- Use React DevTools to inspect component state
- Check browser console for TypeScript errors (not caught at build time)
- Test responsive design at mobile (375px), tablet (768px), desktop (1024px+) breakpoints

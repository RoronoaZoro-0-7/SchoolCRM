import { AppLayout } from '@/components/layout/app-layout'
import { MetricCard } from '@/components/dashboard/metric-card'
import { SyllabusTable } from '@/components/dashboard/syllabus-table'
import { FeeSummary } from '@/components/dashboard/fee-summary'
import { NoticesPanel } from '@/components/dashboard/notices-panel'
import { RankingsPanel } from '@/components/dashboard/rankings-panel'
import { dashboardMetrics } from '@/lib/data/dashboard-data'

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto animate-fadeIn">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-baseline gap-3">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
              Dashboard
            </h1>
          </div>
          <p className="text-muted-foreground mt-2 text-lg">Welcome back, Administrator</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {dashboardMetrics.map((metric, index) => (
            <div key={index} style={{ animationDelay: `${index * 100}ms` }} className="animate-slideInLeft">
              <MetricCard {...metric} />
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Tables */}
          <div className="lg:col-span-2 space-y-8">
            <div className="animate-slideInLeft" style={{ animationDelay: '200ms' }}>
              <SyllabusTable />
            </div>
            <div className="animate-slideInLeft" style={{ animationDelay: '300ms' }}>
              <FeeSummary />
            </div>
          </div>

          {/* Right Column - Panels */}
          <div className="space-y-8">
            <div className="animate-slideInRight" style={{ animationDelay: '200ms' }}>
              <NoticesPanel />
            </div>
            <div className="animate-slideInRight" style={{ animationDelay: '300ms' }}>
              <RankingsPanel />
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

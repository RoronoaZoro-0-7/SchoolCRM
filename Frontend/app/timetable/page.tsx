import { AppLayout } from '@/components/layout/app-layout'
import { TimetableGrid } from '@/components/timetable/timetable-grid'

export default function TimetablePage() {
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground dark:text-slate-100">Timetable</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">View and manage class schedules</p>
        </div>

        <TimetableGrid />
      </div>
    </AppLayout>
  )
}

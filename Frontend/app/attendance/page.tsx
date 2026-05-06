import { AppLayout } from '@/components/layout/app-layout'
import { AttendanceForm } from '@/components/attendance/attendance-form'

export default function AttendancePage() {
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground dark:text-slate-100">Attendance</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Mark and manage student attendance</p>
        </div>

        <AttendanceForm />
      </div>
    </AppLayout>
  )
}

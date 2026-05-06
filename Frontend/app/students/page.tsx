'use client'

import { useState } from 'react'
import { AppLayout } from '@/components/layout/app-layout'
import { StudentTable } from '@/components/students/student-table'
import { StudentDetailPanel } from '@/components/students/student-detail-panel'

export default function StudentsPage() {
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null)

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Students</h1>
          <p className="text-slate-600 mt-2">Manage and view student information</p>
        </div>

        <StudentTable onSelectStudent={setSelectedStudentId} />
        <StudentDetailPanel studentId={selectedStudentId} onClose={() => setSelectedStudentId(null)} />
      </div>
    </AppLayout>
  )
}

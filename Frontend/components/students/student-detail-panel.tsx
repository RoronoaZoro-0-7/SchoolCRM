'use client'

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { studentDetails } from '@/lib/data/students-data'
import { X } from 'lucide-react'

interface StudentDetailPanelProps {
  studentId: number | null
  onClose: () => void
}

export function StudentDetailPanel({ studentId, onClose }: StudentDetailPanelProps) {
  if (!studentId || !studentDetails[studentId as keyof typeof studentDetails]) {
    return null
  }

  const student = studentDetails[studentId as keyof typeof studentDetails]

  return (
    <Sheet open={!!studentId} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-96 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Student Details</SheetTitle>
          <SheetDescription>
            Complete information about {student.name}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-4">Personal Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Name</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Roll Number</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.rollNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Gender</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.gender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Date of Birth</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.dob}</span>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-4">Academic Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Class</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.class}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Section</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.section}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Join Date</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.joinDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Attendance</span>
                <span className="text-sm font-medium text-emerald-600">{student.attendance}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Percentage</span>
                <span className="text-sm font-medium text-blue-600">{student.percentage}%</span>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div>
                <span className="text-xs text-slate-600 dark:text-slate-400">Email</span>
                <p className="text-sm font-medium text-foreground dark:text-slate-200 break-all">{student.email}</p>
              </div>
              <div>
                <span className="text-xs text-slate-600 dark:text-slate-400">Phone</span>
                <p className="text-sm font-medium text-foreground dark:text-slate-200">{student.phone}</p>
              </div>
              <div>
                <span className="text-xs text-slate-600 dark:text-slate-400">Address</span>
                <p className="text-sm font-medium text-foreground dark:text-slate-200">{student.address}</p>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">City</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.city}</span>
              </div>
            </div>
          </div>

          {/* Parent Information */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-4">Parent Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Parent Name</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.parentName}</span>
              </div>
              <div>
                <span className="text-xs text-slate-600 dark:text-slate-400">Parent Email</span>
                <p className="text-sm font-medium text-foreground dark:text-slate-200 break-all">{student.parentEmail}</p>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Parent Phone</span>
                <span className="text-sm font-medium text-foreground dark:text-slate-200">{student.parentPhone}</span>
              </div>
            </div>
          </div>

          {/* Fee Status */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-4">Fee Status</h3>
            <div className="flex justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">Status</span>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                student.feeStatus === 'paid'
                  ? 'bg-emerald-100 dark:bg-slate-700 text-emerald-700 dark:text-emerald-300'
                  : 'bg-red-100 dark:bg-slate-700 text-red-700 dark:text-red-300'
              }`}>
                {student.feeStatus === 'paid' ? 'Paid' : 'Pending'}
              </span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

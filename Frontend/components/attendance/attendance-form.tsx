'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { attendanceRecords } from '@/lib/data/attendance-data'
import { Check, X, Clock } from 'lucide-react'
import { toast } from 'sonner'

export function AttendanceForm() {
  const [records, setRecords] = useState(attendanceRecords)
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  const handleStatusChange = (id: number, newStatus: 'present' | 'absent' | 'late') => {
    setRecords(records.map(record =>
      record.id === id ? { ...record, status: newStatus } : record
    ))
  }

  const handleSubmit = () => {
    toast.success('Attendance marked successfully', {
      description: `Attendance recorded for ${date}`,
    })
  }

  const presentCount = records.filter(r => r.status === 'present').length
  const absentCount = records.filter(r => r.status === 'absent').length
  const lateCount = records.filter(r => r.status === 'late').length

  return (
    <div className="space-y-6">
      {/* Date Selector */}
      <div className="bg-card dark:bg-slate-800 border border-border/30 dark:border-slate-700/50 rounded-lg p-6 hover-lift shadow-md dark:shadow-lg">
        <div className="space-y-4">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-2">
              Select Date
            </label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border border-border dark:border-slate-700 bg-white dark:bg-slate-700 text-foreground dark:text-slate-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent"
            />
          </div>

          {/* Summary */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="bg-card dark:bg-gradient-to-br dark:from-emerald-900/40 dark:to-slate-900 border border-border/30 dark:border-emerald-500/20 rounded-lg p-4 hover-lift shadow-sm dark:shadow-md dark:hover:shadow-emerald-500/30">
              <p className="text-xs text-emerald-600 dark:text-emerald-300 font-medium">Present</p>
              <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-200 mt-1">{presentCount}</p>
            </div>
            <div className="bg-card dark:bg-gradient-to-br dark:from-red-900/40 dark:to-slate-900 border border-border/30 dark:border-red-500/20 rounded-lg p-4 hover-lift shadow-sm dark:shadow-md dark:hover:shadow-red-500/30">
              <p className="text-xs text-red-600 dark:text-red-300 font-medium">Absent</p>
              <p className="text-2xl font-bold text-red-700 dark:text-red-200 mt-1">{absentCount}</p>
            </div>
            <div className="bg-card dark:bg-gradient-to-br dark:from-amber-900/40 dark:to-slate-900 border border-border/30 dark:border-amber-500/20 rounded-lg p-4 hover-lift shadow-sm dark:shadow-md dark:hover:shadow-amber-500/30">
              <p className="text-xs text-amber-600 dark:text-amber-300 font-medium">Late</p>
              <p className="text-2xl font-bold text-amber-700 dark:text-amber-200 mt-1">{lateCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-cyan-500/20 rounded-lg overflow-hidden shadow-md dark:shadow-2xl hover-lift dark:hover:shadow-cyan-500/30">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border/30 dark:border-slate-700/50 hover:bg-transparent bg-slate-50 dark:bg-slate-700/30">
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Student Name</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Roll No</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Class</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record) => (
              <TableRow key={record.id} className="border-b border-border/20 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 group">
                <TableCell className="font-medium text-foreground dark:text-slate-200">{record.studentName}</TableCell>
                <TableCell className="text-slate-600">{record.id.toString().padStart(4, '0')}</TableCell>
                <TableCell className="text-slate-600">{record.class}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant={record.status === 'present' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleStatusChange(record.id, 'present')}
                      className={record.status === 'present' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                    >
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={record.status === 'absent' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleStatusChange(record.id, 'absent')}
                      className={record.status === 'absent' ? 'bg-red-600 hover:bg-red-700' : ''}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={record.status === 'late' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleStatusChange(record.id, 'late')}
                      className={record.status === 'late' ? 'bg-amber-600 hover:bg-amber-700' : ''}
                    >
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 text-white">
          Save Attendance
        </Button>
      </div>
    </div>
  )
}

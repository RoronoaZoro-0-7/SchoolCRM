'use client'

import { useState } from 'react'
import { timetableData, days } from '@/lib/data/timetable-data'

export function TimetableGrid() {
  const [selectedClass] = useState('10-A')
  const classData = timetableData[selectedClass as keyof typeof timetableData]
  const daysData = classData as any

  return (
    <div className="bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-violet-500/20 rounded-lg overflow-hidden shadow-md dark:shadow-2xl hover-lift dark:hover:shadow-violet-500/30">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border/30 dark:border-slate-700/40 bg-slate-50 dark:bg-slate-800/50">
        <div className="flex items-center gap-4">
          <div>
            <label htmlFor="class" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">
              Select Class
            </label>
            <select
              id="class"
              defaultValue="10-A"
              className="px-3 py-2 border border-border dark:border-slate-700 bg-white dark:bg-slate-700 text-foreground dark:text-slate-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent"
            >
              <option value="10-A">Class 10-A</option>
              <option value="10-B">Class 10-B</option>
              <option value="9-A">Class 9-A</option>
              <option value="9-B">Class 9-B</option>
            </select>
          </div>
          <h2 className="text-lg font-semibold text-foreground dark:text-slate-100">Weekly Schedule</h2>
        </div>
      </div>

      {/* Timetable Grid */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/30 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-700/30">
              <th className="px-4 py-3 text-left text-sm font-semibold text-muted-foreground dark:text-slate-400 w-20">Period</th>
              {days.map((day) => (
                <th
                  key={day}
                  className="px-4 py-3 text-left text-sm font-semibold text-muted-foreground dark:text-slate-400 border-l border-border/30 dark:border-slate-700/50 min-w-48"
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5, 6].map((period) => (
              <tr key={period} className="border-b border-border/20 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 group">
                <td className="px-4 py-3 text-sm font-medium text-foreground dark:text-slate-200 bg-slate-50 dark:bg-slate-700/30">
                  P{period}
                </td>
                {days.map((day) => {
                  const dayKey = day.toLowerCase() as keyof typeof daysData
                  const lecture = daysData[dayKey]?.[period - 1]

                  return (
                    <td
                      key={`${day}-${period}`}
                      className="px-4 py-3 text-sm border-l border-border/30 dark:border-slate-700/50 group-hover:bg-slate-100/50 dark:group-hover:bg-slate-700/30 smooth-transition"
                    >
                      {lecture ? (
                        <div className="space-y-1">
                          <p className="font-semibold text-blue-600 dark:text-blue-400">{lecture.subject}</p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">{lecture.teacher}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-500">{lecture.time}</p>
                        </div>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">-</span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="px-6 py-4 border-t border-border/30 dark:border-slate-700/40 bg-slate-50 dark:bg-slate-800/50">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-foreground dark:text-slate-200">Note:</span> Classes are Monday to Friday, with a lunch break at 12:15 PM
        </p>
      </div>
    </div>
  )
}

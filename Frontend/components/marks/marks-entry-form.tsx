'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { marksData } from '@/lib/data/marks-data'
import { toast } from 'sonner'

export function MarksEntryForm() {
  const [marks, setMarks] = useState(marksData)
  const [exam, setExam] = useState('mid-term')

  const handleMarksChange = (id: number, subject: string, value: string) => {
    const numValue = parseInt(value) || 0
    setMarks(marks.map(mark =>
      mark.id === id
        ? {
            ...mark,
            [subject]: numValue,
            total: numValue + Object.values({
              hindi: mark.hindi,
              english: mark.english,
              mathematics: mark.mathematics,
              science: mark.science,
              socialStudies: mark.socialStudies,
              [subject]: numValue,
            } as any).reduce((a: number, b: number) => a + b, 0) - (mark as any)[subject],
          }
        : mark
    ))
  }

  const handleSubmit = () => {
    toast.success('Marks saved successfully', {
      description: `${exam} marks have been recorded`,
    })
  }

  return (
    <div className="space-y-6">
      {/* Exam Selector */}
      <div className="bg-card dark:bg-slate-800 border border-border/30 dark:border-slate-700/50 rounded-lg p-6 hover-lift shadow-md dark:shadow-lg">
        <label htmlFor="exam" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-2">
          Select Exam
        </label>
        <select
          id="exam"
          value={exam}
          onChange={(e) => setExam(e.target.value)}
          className="w-full max-w-xs px-3 py-2 border border-border dark:border-slate-700 bg-white dark:bg-slate-700 text-foreground dark:text-slate-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent"
        >
          <option value="mid-term">Mid-term Exam</option>
          <option value="final">Final Exam</option>
          <option value="unit-test-1">Unit Test 1</option>
        </select>
      </div>

      {/* Marks Table */}
      <div className="bg-card dark:bg-slate-800 border border-border/30 dark:border-slate-700/50 rounded-lg overflow-x-auto shadow-md dark:shadow-lg hover-lift">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border/30 dark:border-slate-700/50 hover:bg-transparent">
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Student Name</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Hindi</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">English</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Math</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Science</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Social Studies</TableHead>
              <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {marks.map((mark) => (
              <TableRow key={mark.id} className="border-b border-border/20 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 group">
                <TableCell className="font-medium text-foreground dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 smooth-transition">{mark.studentName}</TableCell>
                <TableCell>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={mark.hindi}
                    onChange={(e) => handleMarksChange(mark.id, 'hindi', e.target.value)}
                    className="w-16 px-2 py-1 border border-border dark:border-slate-700 bg-white dark:bg-slate-700 text-foreground dark:text-slate-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={mark.english}
                    onChange={(e) => handleMarksChange(mark.id, 'english', e.target.value)}
                    className="w-16 px-2 py-1 border border-border dark:border-slate-700 bg-white dark:bg-slate-700 text-foreground dark:text-slate-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={mark.mathematics}
                    onChange={(e) => handleMarksChange(mark.id, 'mathematics', e.target.value)}
                    className="w-16 px-2 py-1 border border-border dark:border-slate-700 bg-white dark:bg-slate-700 text-foreground dark:text-slate-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={mark.science}
                    onChange={(e) => handleMarksChange(mark.id, 'science', e.target.value)}
                    className="w-16 px-2 py-1 border border-border dark:border-slate-700 bg-white dark:bg-slate-700 text-foreground dark:text-slate-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={mark.socialStudies}
                    onChange={(e) => handleMarksChange(mark.id, 'socialStudies', e.target.value)}
                    className="w-16 px-2 py-1 border border-border dark:border-slate-700 bg-white dark:bg-slate-700 text-foreground dark:text-slate-100 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                  />
                </TableCell>
                <TableCell className="font-semibold text-blue-600 dark:text-blue-400">{mark.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white hover-lift">
          Save Marks
        </Button>
      </div>
    </div>
  )
}

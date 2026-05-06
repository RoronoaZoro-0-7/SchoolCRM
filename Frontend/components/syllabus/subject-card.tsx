'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { chapters } from '@/lib/data/syllabus-data'
import { Check, Plus } from 'lucide-react'
import { toast } from 'sonner'

interface SubjectCardProps {
  id: number
  name: string
  teacher: string
  progress: number
  totalChapters: number
  completedChapters: number
  description: string
}

export function SubjectCard(props: SubjectCardProps) {
  const subjectChapters = chapters[props.id as keyof typeof chapters] || []
  const [open, setOpen] = useState(false)

  const handleSubmitChapter = (chapterName: string) => {
    toast.success('Chapter submitted successfully', {
      description: `${chapterName} has been submitted for review`,
    })
    setOpen(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{props.name}</CardTitle>
        <CardDescription>{props.teacher}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-slate-600">{props.description}</p>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-xs font-medium text-slate-700">Progress</span>
            <span className="text-xs font-medium text-blue-600">{props.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${props.progress}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {props.completedChapters} of {props.totalChapters} chapters completed
          </p>
        </div>

        {/* Chapters List */}
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {subjectChapters.map((chapter) => (
            <div key={chapter.id} className="flex items-center gap-2 p-2 bg-slate-50 rounded-md">
              <Check className={`w-4 h-4 flex-shrink-0 ${
                chapter.status === 'completed' ? 'text-emerald-600' : 'text-gray-300'
              }`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{chapter.name}</p>
                <p className="text-xs text-slate-500 truncate">
                  {chapter.status === 'completed'
                    ? `Submitted on ${chapter.submissionDate}`
                    : chapter.status === 'in-progress'
                    ? 'In progress'
                    : 'Not started'}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full border-blue-200 text-blue-600 hover:bg-blue-50">
              <Plus className="w-4 h-4 mr-2" />
              Submit Chapter
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Submit Chapter</DialogTitle>
              <DialogDescription>
                Submit your work for {props.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select a chapter...</option>
                {subjectChapters
                  .filter(ch => ch.status !== 'completed')
                  .map(ch => (
                    <option key={ch.id} value={ch.id}>{ch.name}</option>
                  ))}
              </select>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                  placeholder="Add any notes about your submission..."
                />
              </div>
              <Button
                onClick={() => handleSubmitChapter(props.name)}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Submit
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

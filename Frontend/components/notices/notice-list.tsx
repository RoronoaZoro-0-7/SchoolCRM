'use client'

import { notices } from '@/lib/data/notices-data'
import { AlertTriangle, AlertCircle, Info } from 'lucide-react'

export function NoticeList() {
  const getIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="w-5 h-5 text-red-600" />
      case 'medium':
        return <AlertCircle className="w-5 h-5 text-amber-600" />
      default:
        return <Info className="w-5 h-5 text-blue-600" />
    }
  }

  const getBgColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 border-l-red-600'
      case 'medium':
        return 'bg-amber-50 border-l-amber-600'
      default:
        return 'bg-blue-50 border-l-blue-600'
    }
  }

  return (
    <div className="space-y-4">
      {notices.map((notice) => (
        <div
          key={notice.id}
          className={`border-l-4 p-5 rounded-md ${getBgColor(notice.priority)}`}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 mt-0.5">
              {getIcon(notice.priority)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{notice.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{notice.content}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3 flex-wrap">
                <span className="text-xs text-slate-500">
                  {new Date(notice.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="text-xs text-slate-500">By {notice.author}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  notice.priority === 'high'
                    ? 'bg-red-200 text-red-700'
                    : notice.priority === 'medium'
                    ? 'bg-amber-200 text-amber-700'
                    : 'bg-blue-200 text-blue-700'
                }`}>
                  {notice.priority.charAt(0).toUpperCase() + notice.priority.slice(1)}
                </span>
                <span className="text-xs text-slate-500">For: {notice.audience}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

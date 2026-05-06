import { recentNotices } from '@/lib/data/dashboard-data'
import { AlertCircle, Info, AlertTriangle } from 'lucide-react'

export function NoticesPanel() {
  const getIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-red-600" />
      case 'medium':
        return <AlertCircle className="w-4 h-4 text-amber-600" />
      default:
        return <Info className="w-4 h-4 text-blue-600" />
    }
  }

  const getBgColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 border-red-200'
      case 'medium':
        return 'bg-amber-50 border-amber-200'
      default:
        return 'bg-blue-50 border-blue-200'
    }
  }

  return (
    <div className="bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-amber-500/20 rounded-xl overflow-hidden shadow-md dark:shadow-2xl hover:shadow-lg dark:hover:shadow-amber-500/30 hover-lift smooth-transition">
      <div className="px-6 py-5 border-b border-border/30 dark:border-slate-700/40 bg-slate-50 dark:bg-slate-800/50">
        <h3 className="font-semibold text-foreground">Recent Notices</h3>
      </div>
      <div className="divide-y divide-border/30 dark:divide-slate-700/40">
        {recentNotices.map((notice, index) => (
          <div 
            key={notice.id} 
            className={`p-4 border-l-4 transition-all duration-300 hover:scale-105 group cursor-pointer ${
              notice.priority === 'high'
                ? 'border-l-red-600 dark:border-l-red-400 bg-red-50/50 dark:bg-red-950/30 hover:bg-red-100/50 dark:hover:bg-red-900/40 dark:hover:shadow-red-500/20'
                : notice.priority === 'medium'
                ? 'border-l-amber-600 dark:border-l-amber-400 bg-amber-50/50 dark:bg-amber-950/30 hover:bg-amber-100/50 dark:hover:bg-amber-900/40 dark:hover:shadow-amber-500/20'
                : 'border-l-blue-600 dark:border-l-blue-400 bg-blue-50/50 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-900/40 dark:hover:shadow-blue-500/20'
            }`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5 group-hover:scale-110 smooth-transition">
                {notice.priority === 'high' ? (
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                ) : notice.priority === 'medium' ? (
                  <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                ) : (
                  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-300 truncate smooth-transition">
                  {notice.title}
                </p>
                <p className="text-xs text-muted-foreground dark:text-slate-400 mt-1 group-hover:text-foreground/70 dark:group-hover:text-slate-300 smooth-transition">
                  {new Date(notice.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

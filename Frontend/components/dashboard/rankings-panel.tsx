import { topRankings } from '@/lib/data/dashboard-data'
import { Award } from 'lucide-react'

export function RankingsPanel() {
  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'text-yellow-500 dark:text-yellow-300 bg-yellow-100 dark:bg-yellow-950/40'
      case 2:
        return 'text-gray-500 dark:text-gray-300 bg-gray-100 dark:bg-gray-950/40'
      case 3:
        return 'text-orange-500 dark:text-orange-300 bg-orange-100 dark:bg-orange-950/40'
      default:
        return 'text-blue-500 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/40'
    }
  }

  return (
    <div className="bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-purple-500/20 rounded-xl overflow-hidden shadow-md dark:shadow-2xl hover:shadow-lg dark:hover:shadow-purple-500/30 hover-lift smooth-transition">
      <div className="px-6 py-5 border-b border-border/30 dark:border-slate-700/40 bg-slate-50 dark:bg-slate-800/50">
        <h3 className="font-semibold text-foreground">Top Rankings</h3>
      </div>
      <div className="divide-y divide-border/30">
        {topRankings.map((student, index) => (
          <div 
            key={student.rank} 
            className="p-4 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${getMedalColor(student.rank)} group-hover:scale-110 smooth-transition shadow-md`}>
                {student.rank === 1 ? '🥇' : student.rank === 2 ? '🥈' : student.rank === 3 ? '🥉' : student.rank}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate smooth-transition">
                  {student.name}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 group-hover:text-foreground smooth-transition">{student.class}</p>
              </div>
              <div className="text-right group-hover:scale-110 smooth-transition">
                <p className="text-sm font-bold bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
                  {student.percentage.toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

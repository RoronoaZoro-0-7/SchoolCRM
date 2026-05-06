import { TrendingUp, Users, CheckCircle, AlertCircle } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string
  change: string
  icon: string
}

export function MetricCard({ label, value, change, icon }: MetricCardProps) {
  const getIcon = () => {
    switch (icon) {
      case 'Users':
        return <Users className="w-8 h-8 text-blue-400 dark:text-blue-300 group-hover:scale-110 smooth-transition" />
      case 'CheckCircle':
        return <CheckCircle className="w-8 h-8 text-emerald-400 dark:text-emerald-300 group-hover:scale-110 smooth-transition" />
      case 'TrendingUp':
        return <TrendingUp className="w-8 h-8 text-yellow-400 dark:text-yellow-300 group-hover:scale-110 smooth-transition" />
      case 'AlertCircle':
        return <AlertCircle className="w-8 h-8 text-red-400 dark:text-red-300 group-hover:scale-110 smooth-transition" />
      default:
        return null
    }
  }

  const isPositive = change.startsWith('+')
  const getIconBg = () => {
    switch (icon) {
      case 'Users':
        return 'bg-blue-100 dark:bg-blue-950/40'
      case 'CheckCircle':
        return 'bg-emerald-100 dark:bg-emerald-950/40'
      case 'TrendingUp':
        return 'bg-yellow-100 dark:bg-yellow-950/40'
      case 'AlertCircle':
        return 'bg-red-100 dark:bg-red-950/40'
      default:
        return 'bg-slate-100 dark:bg-slate-800/50'
    }
  }

  return (
    <div className="group bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-blue-500/20 hover:border-border dark:hover:border-blue-500/40 rounded-xl p-6 hover-lift shadow-md hover:shadow-xl dark:shadow-2xl dark:hover:shadow-blue-500/30 smooth-transition">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground smooth-transition">{label}</p>
          <p className="text-3xl font-bold text-foreground mt-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 smooth-transition">
            {value}
          </p>
          <p className={`text-xs mt-3 font-medium smooth-transition ${
            isPositive 
              ? 'text-emerald-600 dark:text-emerald-400' 
              : 'text-red-600 dark:text-red-400'
          }`}>
            {isPositive && '↑ '}{change}
          </p>
        </div>
        <div className={`p-4 ${getIconBg()} rounded-lg group-hover:shadow-lg smooth-transition`}>
          {getIcon()}
        </div>
      </div>
    </div>
  )
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  BookOpen,
  BarChart3,
  CreditCard,
  Wallet,
  Bell,
  Calendar,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Students', href: '/students', icon: Users },
  { name: 'Attendance', href: '/attendance', icon: ClipboardCheck },
  { name: 'Syllabus', href: '/syllabus', icon: BookOpen },
  { name: 'Marks', href: '/marks', icon: BarChart3 },
  { name: 'Fees', href: '/fees', icon: CreditCard },
  { name: 'Payroll', href: '/payroll', icon: Wallet },
  { name: 'Notices', href: '/notices', icon: Bell },
  { name: 'Timetable', href: '/timetable', icon: Calendar },
]

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 backdrop-blur-sm smooth-transition z-40 shadow-lg dark:shadow-xl md:shadow-md',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full animate-slideInLeft md:animate-none">
          {/* Close button on mobile */}
          <div className="md:hidden p-4 border-b border-sidebar-border">
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="ml-auto hover:bg-sidebar-accent hover-lift"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-3 overflow-y-auto">
            {navigation.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')

              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    className={cn(
                      'w-full justify-start gap-3 px-4 py-2 relative group hover-lift',
                      isActive 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-500 dark:to-purple-600 text-white shadow-md hover:shadow-lg' 
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    )}
                    onClick={onClose}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <Icon className={cn(
                      'w-5 h-5 flex-shrink-0 smooth-transition',
                      isActive ? 'text-white' : 'group-hover:scale-110'
                    )} />
                    <span className={cn(
                      isActive ? 'font-semibold' : 'font-medium',
                      'smooth-transition'
                    )}>
                      {item.name}
                    </span>
                    {isActive && (
                      <div className="absolute inset-y-0 right-0 w-1 bg-white dark:bg-blue-400 rounded-l" />
                    )}
                  </Button>
                </Link>
              )
            })}
          </nav>

          {/* Footer info */}
          <div className="p-4 border-t border-sidebar-border">
            <p className="text-xs text-sidebar-foreground/60 font-medium">
              SchoolCRM v1.0
            </p>
            <p className="text-xs text-sidebar-foreground/50 mt-1">
              © 2024 Aurora Academy
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

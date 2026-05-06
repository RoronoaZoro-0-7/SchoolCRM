'use client'

import { Bell, Menu, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ThemeToggle } from './theme-toggle'

interface NavbarProps {
  onMenuClick?: () => void
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const router = useRouter()
  const [notifications] = useState(3)

  const handleLogout = () => {
    router.push('/login')
  }

  return (
    <nav className="sticky top-0 z-40 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 smooth-transition">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 animate-fadeIn">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="md:hidden hover-lift"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <div className="group cursor-pointer">
            <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent group-hover:opacity-80 smooth-transition">
              Aurora Academy
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 smooth-transition">
              demo.auroraacademy.io
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative hover-lift group"
            title="Notifications"
          >
            <div className="relative">
              <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 smooth-transition" />
              {notifications > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 dark:bg-red-400 rounded-full animate-pulse-soft" />
              )}
            </div>
          </Button>

          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="w-10 h-10 p-0 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-slate-700 dark:to-slate-800 border-blue-300 dark:border-slate-600 text-blue-700 dark:text-blue-400 font-semibold hover:scale-110 hover:shadow-lg smooth-transition"
              >
                AD
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 animate-slideInRight">
              <div className="px-2 py-1.5">
                <p className="text-sm font-semibold">Admin User</p>
                <p className="text-xs text-muted-foreground">admin@auroraacademy.io</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer hover-lift">
                <LogOut className="w-4 h-4 mr-2" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}

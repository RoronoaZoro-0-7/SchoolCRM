'use client'

import { useState } from 'react'
import { Navbar } from './navbar'
import { Sidebar } from './sidebar'

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 smooth-transition flex flex-col">
      {/* Fixed Navbar */}
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      {/* Sidebar + Content Container */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Fixed Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        {/* Scrollable Content Area - Add left padding for desktop sidebar */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden md:ml-64">
          {children}
        </main>
      </div>
    </div>
  )
}

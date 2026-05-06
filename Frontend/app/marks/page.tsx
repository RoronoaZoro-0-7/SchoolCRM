'use client'

import { useState } from 'react'
import { AppLayout } from '@/components/layout/app-layout'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MarksEntryForm } from '@/components/marks/marks-entry-form'
import { RankingsTable } from '@/components/marks/rankings-table'

export default function MarksPage() {
  const [activeTab, setActiveTab] = useState('entry')

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground dark:text-slate-100">Marks Management</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Enter student marks and view rankings</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-xs">
            <TabsTrigger value="entry">Marks Entry</TabsTrigger>
            <TabsTrigger value="rankings">Rankings</TabsTrigger>
          </TabsList>

          <TabsContent value="entry" className="mt-6">
            <MarksEntryForm />
          </TabsContent>

          <TabsContent value="rankings" className="mt-6">
            <RankingsTable />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}

'use client'

import { useState } from 'react'
import { AppLayout } from '@/components/layout/app-layout'
import { FeeTable } from '@/components/fees/fee-table'
import { ReceiptModal } from '@/components/fees/receipt-modal'
import { feeRecords } from '@/lib/data/fees-data'

export default function FeesPage() {
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null)

  const paidCount = feeRecords.filter(r => r.status === 'paid').length
  const pendingCount = feeRecords.filter(r => r.status === 'pending').length
  const overdueCount = feeRecords.filter(r => r.status === 'overdue').length
  const totalCollection = feeRecords
    .filter(r => r.status === 'paid')
    .reduce((sum, r) => sum + r.amount, 0)

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground dark:text-slate-100">Fee Management</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Track fee collection and student payments</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-blue-500/20 rounded-lg p-5 hover-lift shadow-md dark:shadow-2xl dark:hover:shadow-blue-500/30">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Fees</p>
            <p className="text-2xl font-bold text-foreground dark:text-slate-100 mt-2">
              ₹{(totalCollection / 100000).toFixed(1)}L
            </p>
          </div>
          <div className="bg-card dark:bg-gradient-to-br dark:from-emerald-900/40 dark:to-slate-900 border border-border/30 dark:border-emerald-500/20 rounded-lg p-5 hover-lift shadow-md dark:shadow-2xl dark:hover:shadow-emerald-500/30">
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-300">Paid</p>
            <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-200 mt-2">{paidCount}</p>
          </div>
          <div className="bg-card dark:bg-gradient-to-br dark:from-amber-900/40 dark:to-slate-900 border border-border/30 dark:border-amber-500/20 rounded-lg p-5 hover-lift shadow-md dark:shadow-2xl dark:hover:shadow-amber-500/30">
            <p className="text-sm font-medium text-amber-600 dark:text-amber-300">Pending</p>
            <p className="text-2xl font-bold text-amber-700 dark:text-amber-200 mt-2">{pendingCount}</p>
          </div>
          <div className="bg-card dark:bg-gradient-to-br dark:from-red-900/40 dark:to-slate-900 border border-border/30 dark:border-red-500/20 rounded-lg p-5 hover-lift shadow-md dark:shadow-2xl dark:hover:shadow-red-500/30">
            <p className="text-sm font-medium text-red-600 dark:text-red-300">Overdue</p>
            <p className="text-2xl font-bold text-red-700 dark:text-red-200 mt-2">{overdueCount}</p>
          </div>
        </div>

        <FeeTable onViewReceipt={setSelectedStudentId} />
        <ReceiptModal studentId={selectedStudentId} onClose={() => setSelectedStudentId(null)} />
      </div>
    </AppLayout>
  )
}

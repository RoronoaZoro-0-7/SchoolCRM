'use client'

import { useState } from 'react'
import { AppLayout } from '@/components/layout/app-layout'
import { PayrollTable } from '@/components/payroll/payroll-table'
import { PayslipModal } from '@/components/payroll/payslip-modal'
import { payrollData } from '@/lib/data/payroll-data'

export default function PayrollPage() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null)

  const paidCount = payrollData.filter(r => r.status === 'paid').length
  const pendingCount = payrollData.filter(r => r.status === 'pending').length
  const totalSalaries = payrollData.reduce((sum, r) => sum + r.baseSalary, 0)

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground dark:text-slate-100">Payroll Management</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Manage staff salaries and payslips</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-blue-500/20 rounded-lg p-5 hover-lift shadow-md dark:shadow-2xl dark:hover:shadow-blue-500/30">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Payroll</p>
            <p className="text-2xl font-bold text-foreground dark:text-slate-100 mt-2">
              ₹{(totalSalaries / 100000).toFixed(1)}L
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
        </div>

        <PayrollTable onViewPayslip={setSelectedEmployeeId} />
        <PayslipModal employeeId={selectedEmployeeId} onClose={() => setSelectedEmployeeId(null)} />
      </div>
    </AppLayout>
  )
}

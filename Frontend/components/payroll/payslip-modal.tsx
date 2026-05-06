'use client'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { payslipData } from '@/lib/data/payroll-data'
import { Download } from 'lucide-react'

interface PayslipModalProps {
  employeeId: number | null
  onClose: () => void
}

export function PayslipModal({ employeeId, onClose }: PayslipModalProps) {
  if (!employeeId || !payslipData[employeeId as keyof typeof payslipData]) {
    return null
  }

  const payslip = payslipData[employeeId as keyof typeof payslipData]

  const handleDownload = () => {
    const element = document.createElement('a')
    const file = new Blob([JSON.stringify(payslip, null, 2)], { type: 'application/json' })
    element.href = URL.createObjectURL(file)
    element.download = `payslip-${payslip.payslipNo}.json`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <Dialog open={!!employeeId} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Payslip</DialogTitle>
          <DialogDescription>
            Payslip #{payslip.payslipNo}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
          {/* Header */}
          <div className="text-center pb-4 border-b border-slate-300 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-foreground dark:text-slate-100">AURORA ACADEMY</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Payslip - {payslip.month} {payslip.year}</p>
          </div>

          {/* Employee Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Employee Name</p>
              <p className="text-sm font-semibold text-foreground dark:text-slate-200">{payslip.employeeName}</p>
            </div>
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Payslip No.</p>
              <p className="text-sm font-semibold text-foreground dark:text-slate-200">{payslip.payslipNo}</p>
            </div>
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Employee ID</p>
              <p className="text-sm font-semibold text-foreground dark:text-slate-200">{payslip.employeeId}</p>
            </div>
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Designation</p>
              <p className="text-sm font-semibold text-foreground dark:text-slate-200">{payslip.designation}</p>
            </div>
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Payment Date</p>
              <p className="text-sm font-semibold text-foreground dark:text-slate-200">{payslip.paymentDate}</p>
            </div>
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Bank Account</p>
              <p className="text-sm font-semibold text-foreground dark:text-slate-200">{payslip.bankAccount}</p>
            </div>
          </div>

          {/* Earnings */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-3">Earnings</h3>
            <div className="space-y-2 text-sm border-b border-slate-300 dark:border-slate-700 pb-3">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Base Salary</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{payslip.baseSalary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Dearness</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{payslip.dearness.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Allowance</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{payslip.allowance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-emerald-600 dark:text-emerald-400">
                <span>Gross Salary</span>
                <span>₹{payslip.grossSalary.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Deductions */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-3">Deductions</h3>
            <div className="space-y-2 text-sm border-b border-slate-300 dark:border-slate-700 pb-3">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Income Tax</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{payslip.incomeTax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Provident Fund</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{payslip.providentFund.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Other</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{payslip.other.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-red-600 dark:text-red-400">
                <span>Total Deductions</span>
                <span>₹{payslip.totalDeductions.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Net Salary */}
          <div className="bg-blue-100 dark:bg-slate-700 border border-blue-300 dark:border-slate-600 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-foreground dark:text-slate-200">Net Salary</span>
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">₹{payslip.netSalary.toLocaleString()}</span>
            </div>
          </div>

          {/* Download Button */}
          <Button
            onClick={handleDownload}
            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Payslip
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

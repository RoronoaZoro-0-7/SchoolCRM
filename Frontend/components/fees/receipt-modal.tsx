'use client'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { receiptData } from '@/lib/data/fees-data'
import { Download, X } from 'lucide-react'

interface ReceiptModalProps {
  studentId: number | null
  onClose: () => void
}

export function ReceiptModal({ studentId, onClose }: ReceiptModalProps) {
  if (!studentId || !receiptData[studentId as keyof typeof receiptData]) {
    return null
  }

  const receipt = receiptData[studentId as keyof typeof receiptData]

  const handleDownload = () => {
    // Simulate download
    const element = document.createElement('a')
    const file = new Blob([JSON.stringify(receipt, null, 2)], { type: 'application/json' })
    element.href = URL.createObjectURL(file)
    element.download = `receipt-${receipt.receiptNo}.json`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <Dialog open={!!studentId} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Fee Receipt</DialogTitle>
          <DialogDescription>
            Receipt #{receipt.receiptNo}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
          {/* Header */}
          <div className="text-center pb-4 border-b border-slate-300 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-foreground dark:text-slate-100">AURORA ACADEMY</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Fee Receipt</p>
          </div>

          {/* Receipt Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Receipt No.</p>
              <p className="text-sm font-semibold text-foreground dark:text-slate-200">{receipt.receiptNo}</p>
            </div>
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Date</p>
              <p className="text-sm font-semibold text-foreground dark:text-slate-200">{receipt.date}</p>
            </div>
          </div>

          {/* Student Info */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-3">Student Information</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Name</span>
                <span className="font-medium text-foreground dark:text-slate-200">{receipt.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Roll Number</span>
                <span className="font-medium text-foreground dark:text-slate-200">{receipt.rollNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Class</span>
                <span className="font-medium text-foreground dark:text-slate-200">{receipt.class}</span>
              </div>
            </div>
          </div>

          {/* Fee Breakdown */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-3">Fee Breakdown</h3>
            <div className="space-y-2 text-sm border-b border-slate-300 dark:border-slate-700 pb-3">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Tuition Fee</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{receipt.breakdown.tuition.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Activities Fee</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{receipt.breakdown.activities.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Transport Fee</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{receipt.breakdown.transport.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Maintenance Fee</span>
                <span className="font-medium text-foreground dark:text-slate-200">₹{receipt.breakdown.maintenance.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-lg font-bold">
              <span className="text-foreground dark:text-slate-200">Total Amount</span>
              <span className="text-blue-600 dark:text-blue-400">₹{receipt.totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Paid Amount</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">₹{receipt.paidAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Balance Due</span>
              <span className={`font-medium ${receipt.balance === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                ₹{receipt.balance.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <p className="text-xs text-slate-600 dark:text-slate-400">Payment Method</p>
            <p className="text-sm font-semibold text-foreground dark:text-slate-200">{receipt.mode}</p>
          </div>

          {/* Download Button */}
          <Button
            onClick={handleDownload}
            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Receipt
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { feeRecords, receiptData } from '@/lib/data/fees-data'
import { Eye, Download } from 'lucide-react'

interface FeeTableProps {
  onViewReceipt: (studentId: number) => void
}

export function FeeTable({ onViewReceipt }: FeeTableProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-gray-200 hover:bg-transparent">
            <TableHead className="text-slate-700 font-semibold">Student Name</TableHead>
            <TableHead className="text-slate-700 font-semibold">Class</TableHead>
            <TableHead className="text-slate-700 font-semibold">Amount</TableHead>
            <TableHead className="text-slate-700 font-semibold">Due Date</TableHead>
            <TableHead className="text-slate-700 font-semibold">Status</TableHead>
            <TableHead className="text-slate-700 font-semibold">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {feeRecords.map((record) => (
            <TableRow key={record.id} className="border-b border-gray-100 hover:bg-slate-50">
              <TableCell className="font-medium text-slate-900">{record.studentName}</TableCell>
              <TableCell className="text-slate-600">{record.class}</TableCell>
              <TableCell className="font-semibold text-slate-900">₹{record.amount.toLocaleString()}</TableCell>
              <TableCell className="text-slate-600">
                {new Date(record.dueDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </TableCell>
              <TableCell>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  record.status === 'paid'
                    ? 'bg-emerald-100 text-emerald-700'
                    : record.status === 'pending'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {record.status === 'paid'
                    ? 'Paid'
                    : record.status === 'pending'
                    ? 'Pending'
                    : 'Overdue'}
                </span>
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewReceipt(record.id)}
                  className="text-blue-600 hover:bg-blue-50"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Receipt
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

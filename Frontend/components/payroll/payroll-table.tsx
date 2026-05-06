'use client'

import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { payrollData } from '@/lib/data/payroll-data'
import { Eye } from 'lucide-react'

interface PayrollTableProps {
  onViewPayslip: (employeeId: number) => void
}

export function PayrollTable({ onViewPayslip }: PayrollTableProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-gray-200 hover:bg-transparent">
            <TableHead className="text-slate-700 font-semibold">Employee Name</TableHead>
            <TableHead className="text-slate-700 font-semibold">Designation</TableHead>
            <TableHead className="text-slate-700 font-semibold">Base Salary</TableHead>
            <TableHead className="text-slate-700 font-semibold">Month</TableHead>
            <TableHead className="text-slate-700 font-semibold">Status</TableHead>
            <TableHead className="text-slate-700 font-semibold">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payrollData.map((record) => (
            <TableRow key={record.id} className="border-b border-gray-100 hover:bg-slate-50">
              <TableCell className="font-medium text-slate-900">{record.employeeName}</TableCell>
              <TableCell className="text-slate-600">{record.designation}</TableCell>
              <TableCell className="font-semibold text-slate-900">₹{record.baseSalary.toLocaleString()}</TableCell>
              <TableCell className="text-slate-600">{record.month} {record.year}</TableCell>
              <TableCell>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  record.status === 'paid'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {record.status === 'paid' ? 'Paid' : 'Pending'}
                </span>
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewPayslip(record.id)}
                  className="text-blue-600 hover:bg-blue-50"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Payslip
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

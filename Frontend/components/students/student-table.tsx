'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { students as initialStudents } from '@/lib/data/students-data'
import { Search, Edit2, Trash2, Plus } from 'lucide-react'
import { StudentFormModal, StudentFormData } from './student-form-modal'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface StudentTableProps {
  onSelectStudent: (studentId: number) => void
}

export function StudentTable({ onSelectStudent }: StudentTableProps) {
  const [search, setSearch] = useState('')
  const [students, setStudents] = useState(initialStudents)
  const [formOpen, setFormOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<StudentFormData | undefined>()
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const [nextId, setNextId] = useState(Math.max(...initialStudents.map(s => s.id)) + 1)

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(search.toLowerCase()) ||
    student.class.toLowerCase().includes(search.toLowerCase())
  )

  const handleAddNew = () => {
    setEditingStudent(undefined)
    setFormOpen(true)
  }

  const handleEdit = (student: any) => {
    setEditingStudent(student)
    setFormOpen(true)
  }

  const handleDelete = (id: number) => {
    setStudents(students.filter(s => s.id !== id))
    setDeleteConfirm(null)
  }

  const handleSubmit = (data: StudentFormData) => {
    if (editingStudent && data.id) {
      // Update existing student
      setStudents(students.map(s => s.id === data.id ? { ...data, id: data.id } : s))
    } else {
      // Add new student
      setStudents([...students, { ...data, id: nextId }])
      setNextId(nextId + 1)
    }
    setFormOpen(false)
  }

  return (
    <div className="bg-card dark:bg-slate-800 border border-border/30 dark:border-slate-700/50 rounded-xl overflow-hidden shadow-md dark:shadow-lg hover:shadow-lg dark:hover:shadow-xl smooth-transition">
      <div className="px-6 py-4 border-b border-border/30 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-700/30">
        <div className="flex items-center gap-2 group">
          <Search className="w-5 h-5 text-muted-foreground group-focus-within:text-blue-500 smooth-transition" />
          <Input
            placeholder="Search by name, roll number, or class..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-0 bg-transparent shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground placeholder:text-muted-foreground/50"
          />
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border/30 hover:bg-transparent">
            <TableHead className="text-muted-foreground font-semibold">Name</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Roll No</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Class</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Attendance</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredStudents.map((student, index) => (
            <TableRow key={student.id} className="border-b border-border/20 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 smooth-transition group" style={{ animationDelay: `${index * 30}ms` }}>
              <TableCell className="font-medium text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 smooth-transition">{student.name}</TableCell>
              <TableCell className="text-muted-foreground group-hover:text-foreground smooth-transition">{student.rollNo}</TableCell>
              <TableCell className="text-muted-foreground group-hover:text-foreground smooth-transition">{student.class}</TableCell>
              <TableCell className="text-muted-foreground group-hover:text-foreground smooth-transition">{student.attendance}%</TableCell>
              <TableCell>
                <span className={`px-3 py-1.5 rounded-full text-xs font-medium smooth-transition ${
                  student.status === 'Active'
                    ? 'bg-emerald-100 dark:bg-slate-700 text-emerald-700 dark:text-emerald-300'
                    : 'bg-red-100 dark:bg-slate-700 text-red-700 dark:text-red-300'
                }`}>
                  {student.status}
                </span>
              </TableCell>
              <TableCell>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  student.status === 'active'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {student.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </TableCell>
              <TableCell>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectStudent(student.id)}
                  className="text-blue-600 dark:text-blue-400 border-blue-200/50 dark:border-blue-500/30 hover:bg-blue-50 dark:hover:bg-blue-500/10 hover-lift"
                >
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

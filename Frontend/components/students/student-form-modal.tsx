'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface StudentFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: StudentFormData) => void
  initialData?: StudentFormData
  isEditing?: boolean
}

export interface StudentFormData {
  id?: number
  name: string
  rollNo: string
  class: string
  section: string
  dob: string
  gender: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  parentName: string
  parentPhone: string
  parentEmail: string
  status: 'active' | 'inactive'
  joinDate: string
  attendance: number
}

export function StudentFormModal({ open, onOpenChange, onSubmit, initialData, isEditing }: StudentFormModalProps) {
  const [formData, setFormData] = useState<StudentFormData>(
    initialData || {
      name: '',
      rollNo: '',
      class: '',
      section: '',
      dob: '',
      gender: 'Male',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      parentName: '',
      parentPhone: '',
      parentEmail: '',
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0],
      attendance: 0,
    }
  )

  useEffect(() => {
    if (open && initialData) {
      setFormData(initialData)
    }
  }, [open, initialData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    onOpenChange(false)
  }

  const handleChange = (field: keyof StudentFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Student' : 'Add New Student'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Personal Information */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-3">Personal Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Full Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Enter full name"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Roll Number</label>
                <Input
                  value={formData.rollNo}
                  onChange={(e) => handleChange('rollNo', e.target.value)}
                  placeholder="e.g., A001"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Class</label>
                <Select value={formData.class} onValueChange={(value) => handleChange('class', value)}>
                  <SelectTrigger className="bg-white dark:bg-slate-700 border-border dark:border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9-A">9-A</SelectItem>
                    <SelectItem value="9-B">9-B</SelectItem>
                    <SelectItem value="10-A">10-A</SelectItem>
                    <SelectItem value="10-B">10-B</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Section</label>
                <Input
                  value={formData.section}
                  onChange={(e) => handleChange('section', e.target.value)}
                  placeholder="e.g., A"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Date of Birth</label>
                <Input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => handleChange('dob', e.target.value)}
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Gender</label>
                <Select value={formData.gender} onValueChange={(value) => handleChange('gender', value)}>
                  <SelectTrigger className="bg-white dark:bg-slate-700 border-border dark:border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-3">Contact Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="student@example.com"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Phone</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="98765-43210"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Address</label>
                <Input
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Street address"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">City</label>
                <Input
                  value={formData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder="City"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">State</label>
                <Input
                  value={formData.state}
                  onChange={(e) => handleChange('state', e.target.value)}
                  placeholder="State"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Pincode</label>
                <Input
                  value={formData.pincode}
                  onChange={(e) => handleChange('pincode', e.target.value)}
                  placeholder="400001"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
            </div>
          </div>

          {/* Parent Information */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-3">Parent Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Parent Name</label>
                <Input
                  value={formData.parentName}
                  onChange={(e) => handleChange('parentName', e.target.value)}
                  placeholder="Parent name"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Parent Phone</label>
                <Input
                  value={formData.parentPhone}
                  onChange={(e) => handleChange('parentPhone', e.target.value)}
                  placeholder="Parent phone"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Parent Email</label>
                <Input
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) => handleChange('parentEmail', e.target.value)}
                  placeholder="parent@example.com"
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
            </div>
          </div>

          {/* Other Information */}
          <div>
            <h3 className="text-sm font-semibold text-foreground dark:text-slate-200 mb-3">Other Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Join Date</label>
                <Input
                  type="date"
                  value={formData.joinDate}
                  onChange={(e) => handleChange('joinDate', e.target.value)}
                  className="bg-white dark:bg-slate-700 border-border dark:border-slate-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground dark:text-slate-400 mb-1">Status</label>
                <Select value={formData.status} onValueChange={(value: any) => handleChange('status', value)}>
                  <SelectTrigger className="bg-white dark:bg-slate-700 border-border dark:border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 justify-end pt-4 border-t border-border/30 dark:border-slate-700/30">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white hover-lift"
            >
              {isEditing ? 'Update Student' : 'Add Student'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

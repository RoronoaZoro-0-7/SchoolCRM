export const attendanceRecords = [
  { id: 1, studentName: 'Aarush Patel', date: '2024-01-15', status: 'present', class: '10-A' },
  { id: 2, studentName: 'Aisha Khan', date: '2024-01-15', status: 'present', class: '10-B' },
  { id: 3, studentName: 'Rohan Sharma', date: '2024-01-15', status: 'absent', class: '9-A' },
  { id: 4, studentName: 'Priya Nair', date: '2024-01-15', status: 'present', class: '10-A' },
  { id: 5, studentName: 'Advaith Kumar', date: '2024-01-15', status: 'present', class: '9-B' },
  { id: 6, studentName: 'Diya Singh', date: '2024-01-15', status: 'late', class: '10-B' },
  { id: 7, studentName: 'Ethan Roy', date: '2024-01-15', status: 'absent', class: '9-A' },
  { id: 8, studentName: 'Farah Ansari', date: '2024-01-15', status: 'present', class: '10-A' },
  { id: 9, studentName: 'Gajendra Desai', date: '2024-01-15', status: 'present', class: '9-B' },
  { id: 10, studentName: 'Harsha Reddy', date: '2024-01-15', status: 'present', class: '10-B' },
]

export const attendanceCalendarData = {
  'Aarush Patel': {
    '2024-01-01': 'present',
    '2024-01-02': 'present',
    '2024-01-03': 'absent',
    '2024-01-04': 'present',
    '2024-01-05': 'late',
    '2024-01-08': 'present',
    '2024-01-09': 'present',
    '2024-01-10': 'present',
    '2024-01-11': 'present',
    '2024-01-12': 'present',
    '2024-01-15': 'present',
  },
}

export const monthlyAttendanceSummary = [
  { month: 'December', present: 18, absent: 2, late: 1 },
  { month: 'November', present: 20, absent: 1, late: 0 },
  { month: 'October', present: 19, absent: 2, late: 1 },
]

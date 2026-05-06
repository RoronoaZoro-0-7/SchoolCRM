export const subjects = [
  {
    id: 1,
    name: 'Mathematics',
    teacher: 'Dr. Rajesh Kumar',
    progress: 78,
    totalChapters: 18,
    completedChapters: 14,
    color: 'blue',
    description: 'Algebra, Geometry, Trigonometry',
  },
  {
    id: 2,
    name: 'English',
    teacher: 'Ms. Sarah Johnson',
    progress: 65,
    totalChapters: 15,
    completedChapters: 10,
    color: 'emerald',
    description: 'Literature, Grammar, Composition',
  },
  {
    id: 3,
    name: 'Science',
    teacher: 'Dr. Priya Sharma',
    progress: 82,
    totalChapters: 16,
    completedChapters: 13,
    color: 'purple',
    description: 'Physics, Chemistry, Biology',
  },
  {
    id: 4,
    name: 'History',
    teacher: 'Mr. Vikram Singh',
    progress: 71,
    totalChapters: 12,
    completedChapters: 8,
    color: 'amber',
    description: 'Ancient, Medieval, Modern History',
  },
]

export const chapters = {
  1: [
    { id: 1, name: 'Polynomials', status: 'completed', submissionDate: '2024-01-10' },
    { id: 2, name: 'Quadratic Equations', status: 'completed', submissionDate: '2024-01-12' },
    { id: 3, name: 'Arithmetic Progressions', status: 'completed', submissionDate: '2024-01-15' },
    { id: 4, name: 'Triangles', status: 'in-progress', submissionDate: null },
    { id: 5, name: 'Coordinate Geometry', status: 'pending', submissionDate: null },
  ],
  2: [
    { id: 1, name: 'First Flight', status: 'completed', submissionDate: '2024-01-08' },
    { id: 2, name: 'Footprints Without Feet', status: 'completed', submissionDate: '2024-01-11' },
    { id: 3, name: 'Grammar & Tenses', status: 'in-progress', submissionDate: null },
  ],
}

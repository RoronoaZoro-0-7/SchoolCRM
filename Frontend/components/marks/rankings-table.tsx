import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { rankedStudents } from '@/lib/data/marks-data'
import { Award } from 'lucide-react'

export function RankingsTable() {
  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-50 border-l-yellow-600'
      case 2:
        return 'bg-gray-50 border-l-gray-600'
      case 3:
        return 'bg-orange-50 border-l-orange-600'
      default:
        return 'bg-blue-50 border-l-blue-600'
    }
  }

  const getMedal = (rank: number) => {
    switch (rank) {
      case 1:
        return '🥇'
      case 2:
        return '🥈'
      case 3:
        return '🥉'
      default:
        return rank
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-slate-900">Student Rankings</h3>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-b border-gray-200 hover:bg-transparent">
            <TableHead className="text-slate-700 font-semibold">Rank</TableHead>
            <TableHead className="text-slate-700 font-semibold">Student Name</TableHead>
            <TableHead className="text-slate-700 font-semibold">Class</TableHead>
            <TableHead className="text-slate-700 font-semibold">Total Marks</TableHead>
            <TableHead className="text-slate-700 font-semibold">Percentage</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rankedStudents.map((student) => (
            <TableRow
              key={student.rank}
              className={`border-b border-l-4 border-gray-100 ${getMedalColor(student.rank)} hover:opacity-75 transition-opacity`}
            >
              <TableCell className="font-bold text-lg">{getMedal(student.rank)}</TableCell>
              <TableCell className="font-medium text-slate-900">{student.name}</TableCell>
              <TableCell className="text-slate-600">{student.class}</TableCell>
              <TableCell className="font-medium text-slate-900">{student.totalMarks}</TableCell>
              <TableCell>
                <span className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  {student.percentage.toFixed(1)}%
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { syllabusCompletion } from '@/lib/data/dashboard-data'

export function SyllabusTable() {
  return (
    <div className="bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-cyan-500/20 rounded-xl overflow-hidden shadow-md dark:shadow-2xl hover:shadow-lg dark:hover:shadow-cyan-500/30 hover-lift smooth-transition">
      <div className="px-6 py-5 border-b border-border/30 dark:border-slate-700/40 bg-slate-50 dark:bg-slate-800/50">
        <h3 className="font-semibold text-foreground">Syllabus Completion</h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border/30 dark:border-slate-700/40 hover:bg-transparent">
            <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Subject</TableHead>
            <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Teacher</TableHead>
            <TableHead className="text-muted-foreground dark:text-slate-400 font-semibold">Progress</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {syllabusCompletion.map((item, index) => (
            <TableRow 
              key={index} 
              className="border-b border-border/20 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 smooth-transition group"
            >
              <TableCell className="font-medium text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 smooth-transition">
                {item.subject}
              </TableCell>
              <TableCell className="text-slate-600 dark:text-slate-400 group-hover:text-foreground smooth-transition">
                {item.teacher}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-muted rounded-full h-2.5 max-w-xs overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-400 dark:to-blue-500 h-2.5 rounded-full smooth-transition"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 min-w-[3rem] text-right smooth-transition">
                    {item.progress}%
                  </span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

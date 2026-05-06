import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { feeSummary } from '@/lib/data/dashboard-data'

export function FeeSummary() {
  return (
    <div className="bg-card dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-border/30 dark:border-emerald-500/20 rounded-xl overflow-hidden shadow-md dark:shadow-2xl hover:shadow-lg dark:hover:shadow-emerald-500/30 hover-lift smooth-transition">
      <div className="px-6 py-5 border-b border-border/30 dark:border-slate-700/40 bg-slate-50 dark:bg-slate-800/50">
        <h3 className="font-semibold text-foreground">Fee Collection Summary</h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border/30 hover:bg-transparent">
            <TableHead className="text-muted-foreground font-semibold">Class</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Paid / Total</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Collection</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {feeSummary.map((item, index) => (
            <TableRow key={index} className="border-b border-border/20 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 smooth-transition group">
              <TableCell className="font-medium text-foreground group-hover:text-emerald-400 dark:group-hover:text-emerald-300 smooth-transition">
                {item.className}
              </TableCell>
              <TableCell className="text-slate-600 dark:text-slate-400 group-hover:text-foreground smooth-transition">
                {item.paid}/{item.total}
              </TableCell>
              <TableCell className="font-medium text-foreground group-hover:text-emerald-400 dark:group-hover:text-emerald-300 smooth-transition">
                {item.collection}
              </TableCell>
              <TableCell>
                <span className={`px-3 py-1.5 rounded-full text-xs font-medium smooth-transition ${
                  item.paid === item.total
                    ? 'bg-emerald-100 dark:bg-slate-700 text-emerald-700 dark:text-emerald-300'
                    : 'bg-amber-100 dark:bg-slate-700 text-amber-700 dark:text-amber-300'
                }`}>
                  {item.paid === item.total ? 'Complete' : 'Pending'}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

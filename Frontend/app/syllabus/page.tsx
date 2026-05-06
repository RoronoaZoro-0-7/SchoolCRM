import { AppLayout } from '@/components/layout/app-layout'
import { SubjectCard } from '@/components/syllabus/subject-card'
import { subjects } from '@/lib/data/syllabus-data'

export default function SyllabusPage() {
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Syllabus</h1>
          <p className="text-slate-600 mt-2">Track curriculum progress and submit chapters</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} {...subject} />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}

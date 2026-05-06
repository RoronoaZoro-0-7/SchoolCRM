import { AppLayout } from '@/components/layout/app-layout'
import { NoticeFormModal } from '@/components/notices/notice-form-modal'
import { NoticeList } from '@/components/notices/notice-list'

export default function NoticesPage() {
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Notices</h1>
            <p className="text-slate-600 mt-2">Create and manage school notices</p>
          </div>
          <NoticeFormModal />
        </div>

        <NoticeList />
      </div>
    </AppLayout>
  )
}

import { Outlet } from 'react-router'

export default function LayoutLarguraFixa() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-sm">
        <Outlet />
      </div>
    </main>
  )
}

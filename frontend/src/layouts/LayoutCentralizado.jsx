import { Outlet } from 'react-router'

export default function LayoutCentralizado() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-sm">
        <Outlet />
      </div>
    </main>
  )
}

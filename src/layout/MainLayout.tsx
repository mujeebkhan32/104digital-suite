import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../components/AuthProvider';

export default function MainLayout() {
  const { user, loading, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-6 px-4 py-6 lg:px-8">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-5 shadow-glow backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-500">All-in-one Upwork CRM</p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">GigRadar + Upwex workflow hub</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Build the complete CRM for agencies, freelancers, and platform-driven teams with pipeline tracking, AI proposals, unified inbox, analytics, and future Upwork integrations.</p>
          </div>
          <div className="grid gap-3 sm:inline-flex sm:items-center">
            <div className="rounded-3xl bg-slate-900/90 px-4 py-3 text-sm text-slate-300 ring-1 ring-slate-700/80">Ready for 2026 Upwork workflows</div>
            {loading ? (
              <div className="rounded-3xl bg-slate-900 px-4 py-3 text-sm text-slate-400">Loading user...</div>
            ) : user ? (
              <div className="flex items-center gap-3 rounded-3xl bg-slate-900 px-4 py-3 text-sm text-slate-300">
                <div className="h-9 w-9 rounded-2xl bg-violet-500/20 grid place-items-center text-violet-200">{user.email?.[0]?.toUpperCase() ?? 'U'}</div>
                <div>
                  <div className="font-semibold text-white">{user.email}</div>
                  <button onClick={signOut} className="mt-1 text-xs text-slate-400 hover:text-white">Sign out</button>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl bg-slate-900 px-4 py-3 text-sm text-slate-300">Sign in from Settings to sync data</div>
            )}
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <Sidebar />
          <main className="rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

import { NavLink } from 'react-router-dom';

const links = [
  { path: '/', label: 'Dashboard' },
  { path: '/leads', label: 'Leads' },
  { path: '/inbox', label: 'Inbox' },
  { path: '/proposals', label: 'Proposals' },
  { path: '/analytics', label: 'Analytics' },
  { path: '/upwork', label: 'Upwork' },
  { path: '/competitors', label: 'Competitors' },
  { path: '/financials', label: 'Financials' },
  { path: '/settings', label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-72 shrink-0 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-glow backdrop-blur-xl">
      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-200 shadow-sm ring-1 ring-slate-700/80">
          <span className="h-8 w-8 rounded-2xl bg-violet-500/10 text-violet-300 grid place-items-center">G</span>
          GigRadar CRM
        </div>
        <p className="text-sm leading-6 text-slate-400">Unified Upwork workflow, proposals, analytics, and automation in one place.</p>
      </div>

      <nav className="space-y-2">
        {links.map(link => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `block rounded-3xl px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-slate-900 text-white shadow-sm ring-1 ring-violet-500/30' : 'text-slate-300 hover:bg-slate-900/80 hover:text-white'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

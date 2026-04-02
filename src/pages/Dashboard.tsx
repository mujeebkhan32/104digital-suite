import { leads, proposals, threads } from '../data/sample';

const metrics = [
  { label: 'Active Deals', value: '24', delta: '+16%' },
  { label: 'Response Rate', value: '78%', delta: '+9%' },
  { label: 'AI Proposals', value: '12', delta: '+40%' },
  { label: 'Win Rate', value: '53%', delta: '+7%' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(metric => (
          <div key={metric.label} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-glow">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{metric.label}</p>
            <div className="mt-4 flex items-end justify-between gap-4">
              <p className="text-3xl font-semibold text-white">{metric.value}</p>
              <span className="rounded-2xl bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">{metric.delta}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6 rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Pipeline snapshot</h2>
              <p className="mt-1 text-sm text-slate-400">Deal stage tracking, value totals, and AI follow-up alerts.</p>
            </div>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-400">Upwork-ready</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {['Discovery', 'Proposal', 'Negotiation'].map(stage => (
              <div key={stage} className="rounded-3xl bg-slate-950/70 p-4">
                <p className="text-sm text-slate-400">{stage}</p>
                <p className="mt-3 text-2xl font-semibold text-white">{Math.floor(Math.random() * 20) + 8}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
          <h2 className="text-xl font-semibold text-white">Recent inbox activity</h2>
          <p className="mt-1 text-sm text-slate-400">Unified messages across Upwork accounts, private team notes, and client reply signals.</p>
          <div className="mt-6 space-y-3">
            {threads.slice(0, 3).map(thread => (
              <div key={thread.id} className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-white">{thread.contact}</p>
                  <span className="text-xs text-slate-500">{thread.updated}</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{thread.preview}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
          <h2 className="text-xl font-semibold text-white">2026 Product roadmap</h2>
          <div className="mt-5 space-y-4 text-sm text-slate-400">
            <p>Q2: AI proposal scoring, Connects optimization, and multi-account message sync.</p>
            <p>Q3: Upwork/Fiverr/Toptal integrations, voice notes, and competitor intelligence.</p>
            <p>Q4: revenue forecasting, white-label reports, and smart contract negotiation assistance.</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow">
          <h2 className="text-xl font-semibold text-white">Quick actions</h2>
          <div className="mt-5 space-y-3">
            <button className="w-full rounded-3xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">Create new lead</button>
            <button className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 transition hover:border-violet-500/70">Start AI proposal</button>
            <button className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 transition hover:border-emerald-500/70">Review reply performance</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Analytics() {
  const cards = [
    { title: 'Win/Loss rate', value: '53%', trend: '+8%' },
    { title: 'Reply time', value: '2h 18m', trend: '-14%' },
    { title: 'Connects ROI', value: '17x', trend: '+23%' },
    { title: 'Proposal score', value: '92', trend: '+7pts' },
  ];

  const scoredProposals = [
    { title: 'Growth campaign audit', score: 94, status: 'High fit' },
    { title: 'SaaS proposal toolkit', score: 88, status: 'Good fit' },
    { title: 'Remote hiring funnel', score: 79, status: 'Needs review' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <h2 className="text-xl font-semibold text-white">Performance analytics</h2>
        <p className="mt-1 text-sm text-slate-400">Track conversion metrics, response behavior, proposal quality, and Connects optimization for every account.</p>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map(card => (
          <div key={card.title} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-5 shadow-glow">
            <p className="text-sm text-slate-400">{card.title}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
            <p className="mt-3 text-sm text-slate-400">{card.trend} vs last month</p>
          </div>
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6 shadow-glow">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Proposal scoring dashboard</h3>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">Realtime</span>
          </div>
          <div className="mt-6 space-y-4">
            {scoredProposals.map((proposal) => (
              <div key={proposal.title} className="rounded-3xl border border-slate-800/90 bg-slate-900/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{proposal.title}</p>
                    <p className="text-sm text-slate-400">{proposal.status}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">{proposal.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
          <h3 className="text-lg font-semibold text-white">Connects optimization</h3>
          <p className="mt-3 text-sm text-slate-400">Spend Connects strategically with bid recommendations, proposal prioritization, and account-level budgets.</p>
          <div className="mt-5 space-y-4 text-sm text-slate-300">
            <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-4">
              <p className="font-medium text-white">Next best move</p>
              <p className="mt-2">Draft proposals for 3 high-budget jobs with 85%+ score probability.</p>
            </div>
            <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-4">
              <p className="font-medium text-white">Account budget</p>
              <p className="mt-2">Reserve 30 Connects for top-tier clients and 10 for test proposals.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

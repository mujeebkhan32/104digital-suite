import { useEffect, useState } from 'react';
import { fetchCompetitorSignals } from '../services/upworkService';

type CompetitorSignal = {
  id: string;
  title: string;
  category: string;
  score: number;
  insight: string;
};

export default function CompetitorIntelligence() {
  const [signals, setSignals] = useState<CompetitorSignal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      const data = await fetchCompetitorSignals();
      if (!data || data.length === 0) {
        setError('Unable to load competitor insights.');
      } else {
        setSignals(data);
      }
      setLoading(false);
    };

    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Competitor intelligence</h2>
            <p className="mt-1 text-sm text-slate-400">Benchmark proposals, win rates, and pricing signals for your Upwork pipeline.</p>
          </div>
          <button
            className="rounded-3xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
            onClick={() => window.location.reload()}
          >
            Refresh market data
          </button>
        </div>
        {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Top competitor</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Upwork Growth Co.</h3>
          <p className="mt-3 text-sm text-slate-400">Strong proposal conversion and efficient Connects usage across high-budget SaaS bids.</p>
          <div className="mt-6 grid gap-3 text-sm text-slate-300">
            <div className="flex items-center justify-between rounded-3xl bg-slate-900/90 px-4 py-3"><span>Average bid</span><span>$120</span></div>
            <div className="flex items-center justify-between rounded-3xl bg-slate-900/90 px-4 py-3"><span>Reply rate</span><span>68%</span></div>
            <div className="flex items-center justify-between rounded-3xl bg-slate-900/90 px-4 py-3"><span>Win ratio</span><span>47%</span></div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6 shadow-glow lg:col-span-2">
          <h3 className="text-lg font-semibold text-white">Competitor activity feed</h3>
          <p className="mt-2 text-sm text-slate-400">Track the latest hiring signal, budget ranges, and positioning insights your competitors are using.</p>
          {loading ? (
            <div className="mt-6 rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 text-slate-400">Loading competitor insights…</div>
          ) : (
            <div className="mt-6 space-y-4">
              {signals.map((signal) => (
                <div key={signal.id} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{signal.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{signal.category}</p>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">{signal.score}%</span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-300">{signal.insight}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6 shadow-glow">
          <h3 className="text-lg font-semibold text-white">Rate suggestions</h3>
          <p className="mt-2 text-sm text-slate-400">Use competitor pricing to tune your rate card and win more bids without lowering margins.</p>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            <li>• Premium hourly range for SaaS growth projects: <span className="text-white">$95–$135</span></li>
            <li>• Best bid mix: <span className="text-white">Fixed + milestone</span></li>
            <li>• Smart follow-up cadence: <span className="text-white">2 messages over 5 days</span></li>
          </ul>
        </div>
        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
          <h3 className="text-lg font-semibold text-white">Future roadmap</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            <li>• Voice-to-proposal scoring</li>
            <li>• Contract negotiation assistant</li>
            <li>• Multi-account Upwork/Fiverr/Toptal sync</li>
            <li>• Competitor location and hiring budget trends</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

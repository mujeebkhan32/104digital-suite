import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../components/AuthProvider';
import { fetchLeads, insertLead, LeadRecord } from '../services/crmService';
import { leads as sampleLeads } from '../data/sample';

const stageColors: Record<string, string> = {
  Discovery: 'bg-sky-500/10 text-sky-200',
  Proposal: 'bg-violet-500/10 text-violet-200',
  Negotiation: 'bg-amber-500/10 text-amber-200',
  Won: 'bg-emerald-500/10 text-emerald-200',
};

export default function Leads() {
  const { user } = useAuth();
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newLead, setNewLead] = useState({ name: '', company: '', stage: 'Discovery', value: '$0', last_activity: 'Just now' });

  const canSync = useMemo(() => Boolean(user), [user]);

  useEffect(() => {
    if (!user) {
      setLeads(sampleLeads as LeadRecord[]);
      return;
    }

    const loadLeads = async () => {
      setLoading(true);
      setError('');
      const { data, error } = await fetchLeads(user.id);
      if (error) {
        setError(error.message);
      } else {
        setLeads(data ?? []);
      }
      setLoading(false);
    };

    loadLeads();
  }, [user]);

  const handleCreateLead = async (event) => {
    event.preventDefault();
    if (!user) {
      setError('Sign in to save leads.');
      return;
    }

    setLoading(true);
    const { data, error } = await insertLead(user.id, newLead);
    if (error) {
      setError(error.message);
    } else if (data?.length) {
      setLeads((current) => [data[0], ...current]);
      setNewLead({ name: '', company: '', stage: 'Discovery', value: '$0', last_activity: 'Just now' });
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Lead board</h2>
            <p className="mt-1 text-sm text-slate-400">Manage all prospects and deal stages in one pipeline-ready view.</p>
          </div>
          <button className="rounded-3xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">New lead</button>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-5">
            <p className="text-sm text-slate-400">Quick add a lead to your synced CRM.</p>
            <form onSubmit={handleCreateLead} className="mt-4 space-y-4">
              <input
                value={newLead.name}
                onChange={(event) => setNewLead({ ...newLead, name: event.target.value })}
                placeholder="Lead name"
                className="w-full rounded-3xl border border-slate-800/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-violet-500"
              />
              <input
                value={newLead.company}
                onChange={(event) => setNewLead({ ...newLead, company: event.target.value })}
                placeholder="Company"
                className="w-full rounded-3xl border border-slate-800/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-violet-500"
              />
              <div className="grid gap-3 sm:grid-cols-3">
                <select
                  value={newLead.stage}
                  onChange={(event) => setNewLead({ ...newLead, stage: event.target.value })}
                  className="w-full rounded-3xl border border-slate-800/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-violet-500"
                >
                  <option>Discovery</option>
                  <option>Proposal</option>
                  <option>Negotiation</option>
                  <option>Won</option>
                </select>
                <input
                  value={newLead.value}
                  onChange={(event) => setNewLead({ ...newLead, value: event.target.value })}
                  placeholder="Value"
                  className="w-full rounded-3xl border border-slate-800/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-violet-500"
                />
                <button
                  type="submit"
                  className="w-full rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  {loading ? 'Saving...' : 'Save lead'}
                </button>
              </div>
            </form>
            {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
          </div>

          <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-5 text-sm text-slate-400">
            <p className="font-semibold text-white">Sync status</p>
            <p className="mt-3">{canSync ? 'Connected to Supabase. Leads will persist per user.' : 'Not signed in — sample data is shown.'}</p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-950/80 shadow-glow">
        <table className="min-w-full text-left text-sm text-slate-300">
          <thead className="border-b border-slate-800 bg-slate-900/90 text-slate-400">
            <tr>
              <th className="px-6 py-4">Lead</th>
              <th className="px-6 py-4">Company</th>
              <th className="px-6 py-4">Stage</th>
              <th className="px-6 py-4">Value</th>
              <th className="px-6 py-4">Last Activity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {leads.map((lead) => (
              <tr key={lead.id} className="transition hover:bg-slate-900/70">
                <td className="px-6 py-5 font-medium text-white">{lead.name}</td>
                <td className="px-6 py-5 text-slate-400">{lead.company}</td>
                <td className="px-6 py-5">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${stageColors[lead.stage] ?? 'bg-slate-700 text-slate-200'}`}>
                    {lead.stage}
                  </span>
                </td>
                <td className="px-6 py-5 text-slate-200">{lead.value}</td>
                <td className="px-6 py-5 text-slate-400">{lead.last_activity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

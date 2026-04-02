import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../components/AuthProvider';
import { fetchConnectsRecommendations, fetchUpworkAccounts, importUpworkLeads, syncUpworkAccount } from '../services/upworkService';
import { getUpworkAuthorizationUrl } from '../services/upworkAuthService';
import type { UpworkAccount } from '../data/sample';

export default function UpworkIntegrations() {
  const { user } = useAuth();
  const [accountList, setAccountList] = useState<UpworkAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState({ recommendedBid: '$0', weeklyProposalTarget: '0' });
  const [feedback, setFeedback] = useState('');
  const [importing, setImporting] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const connectedAccounts = useMemo(() => accountList.filter((account) => account.connected).length, [accountList]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const accounts = await fetchUpworkAccounts(user?.id);
      setAccountList(accounts);
      const recs = await fetchConnectsRecommendations();
      setRecommendations(recs);
      setLoading(false);
    };

    load();
  }, [user]);

  const handleSync = async (accountId: string) => {
    setSyncingId(accountId);
    setFeedback('');
    const updated = await syncUpworkAccount(accountId, user?.id);
    if (updated) {
      setAccountList((current) => current.map((item) => (item.id === accountId ? updated : item)));
      setFeedback(`Account ${updated.name} synced successfully.`);
    }
    setSyncingId(null);
  };

  const connectUpwork = async () => {
    setConnecting(true);
    setFeedback('Redirecting to Upwork for authorization…');

    try {
      const authUrl = await getUpworkAuthorizationUrl(user?.id);
      window.location.href = authUrl;
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to start Upwork authentication.');
      setConnecting(false);
    }
  };

  const handleImportLeads = async () => {
    if (!user) {
      setFeedback('Please sign in to import Upwork leads into your workspace.');
      return;
    }

    setImporting(true);
    setFeedback('Importing leads from Upwork…');

    const { data, error } = await importUpworkLeads(user.id);
    if (error) {
      setFeedback(`Import failed: ${error.message}`);
    } else {
      setFeedback(`Imported ${data?.length ?? 0} leads from Upwork into Supabase.`);
    }

    setImporting(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Upwork integrations</h2>
            <p className="mt-1 text-sm text-slate-400">Connect and manage Upwork accounts, import leads, and optimize Connects with live recommendations.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button className="rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400" onClick={connectUpwork} disabled={connecting}>
              {connecting ? 'Connecting…' : 'Connect Upwork'}
            </button>
            <button className="rounded-3xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700" onClick={handleImportLeads} disabled={importing}>
              {importing ? 'Importing…' : 'Import Upwork leads'}
            </button>
            <button className="rounded-3xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700" onClick={() => window.location.reload()}>
              Refresh accounts
            </button>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-400">Connected accounts: {connectedAccounts} / {accountList.length}</p>
        {feedback && <p className="mt-3 text-sm text-emerald-300">{feedback}</p>}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {loading ? (
          <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow text-slate-400">Loading accounts…</div>
        ) : (
          accountList.map((account) => (
            <div key={account.id} className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{account.handle}</p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{account.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{account.status}</p>
                </div>
                <div className="space-y-2 text-right">
                  <span className={`inline-flex rounded-full px-3 py-2 text-xs ${account.connected ? 'bg-emerald-500/10 text-emerald-300' : 'bg-amber-500/10 text-amber-200'}`}>
                    {account.connected ? 'Connected' : 'Pending'}
                  </span>
                  <button
                    className="rounded-3xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400"
                    onClick={() => handleSync(account.id)}
                    disabled={syncingId === account.id}
                  >
                    {syncingId === account.id ? 'Syncing…' : 'Sync now'}
                  </button>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-900/90 p-4 text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Connects</p>
                  <p className="mt-2 text-lg font-semibold text-white">{account.connectsLeft}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-4 text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Leads</p>
                  <p className="mt-2 text-lg font-semibold text-white">{account.leadsPending}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-4 text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Last sync</p>
                  <p className="mt-2 text-lg font-semibold text-white">{account.lastSync}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <h3 className="text-lg font-semibold text-white">Connects optimization</h3>
        <p className="mt-3 text-sm text-slate-400">Smart recommendations to preserve your Connects, target high-budget posts, and automatically allocate best-fit proposals.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-950/70 p-5">
            <p className="text-sm text-slate-400">Recommended bid strategy</p>
            <p className="mt-3 text-lg font-semibold text-white">{recommendations.recommendedBid}</p>
          </div>
          <div className="rounded-3xl bg-slate-950/70 p-5">
            <p className="text-sm text-slate-400">Proposal cadence</p>
            <p className="mt-3 text-lg font-semibold text-white">{recommendations.weeklyProposalTarget}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

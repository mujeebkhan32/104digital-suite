import { useEffect, useState } from 'react';
import { fetchUpworkThreads } from '../services/upworkService';
import type { MessageThread } from '../data/sample';

export default function Inbox() {
  const [threads, setThreads] = useState<MessageThread[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadThreads = async () => {
      setLoading(true);
      setError('');
      const data = await fetchUpworkThreads();
      if (!data) {
        setError('Unable to load messages.');
      } else {
        setThreads(data);
      }
      setLoading(false);
    };

    loadThreads();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Unified inbox</h2>
            <p className="mt-1 text-sm text-slate-400">Bring Upwork messages, team notes, and proposal replies into one live feed.</p>
          </div>
          <button
            className="rounded-3xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
            onClick={() => window.location.reload()}
          >
            Refresh feed
          </button>
        </div>
        {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}
      </div>

      {loading ? (
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow text-slate-400">Loading messages…</div>
      ) : (
        <div className="space-y-4">
          {threads.map((thread) => (
            <div key={thread.id} className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-5 shadow-sm transition hover:bg-slate-900/80">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold text-white">{thread.contact}</p>
                  <p className="mt-2 text-sm text-slate-400">{thread.preview}</p>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <span>{thread.updated}</span>
                  {thread.unread > 0 && (
                    <span className="rounded-full bg-violet-500/15 px-2 py-1 text-violet-200">{thread.unread} unread</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

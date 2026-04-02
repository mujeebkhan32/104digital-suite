import { useEffect, useState } from 'react';
import { fetchFinancialOverview } from '../services/upworkService';
import type { Invoice, Contract } from '../data/sample';

export default function Financials() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setFeedback('');
      const data = await fetchFinancialOverview();
      setInvoices(data.invoices);
      setContracts(data.contracts);
      setLoading(false);
    };

    load();
  }, []);

  const outstandingCount = invoices.filter((inv) => inv.status === 'Due').length;
  const reminderCount = invoices.filter((inv) => inv.status === 'Reminder').length;
  const totalRetainer = 24800;

  const handleSyncFinancials = async () => {
    setFeedback('Syncing finance data…');
    const data = await fetchFinancialOverview();
    setInvoices(data.invoices);
    setContracts(data.contracts);
    setFeedback('Finance data refreshed from your Upwork sync source.');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Financial operations</h2>
            <p className="mt-1 text-sm text-slate-400">Track invoices, retainers, contracts, and payment reminders across your freelance workflow.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button className="rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400" onClick={handleSyncFinancials}>
              Sync finance data
            </button>
            <button className="rounded-3xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700">
              Create invoice
            </button>
          </div>
        </div>
        {feedback && <p className="mt-4 text-sm text-emerald-300">{feedback}</p>}
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-5 shadow-glow">
          <p className="text-sm text-slate-400">Outstanding invoices</p>
          <p className="mt-3 text-3xl font-semibold text-white">{outstandingCount}</p>
        </div>
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-5 shadow-glow">
          <p className="text-sm text-slate-400">Retainer value</p>
          <p className="mt-3 text-3xl font-semibold text-white">${totalRetainer.toLocaleString()}</p>
        </div>
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-5 shadow-glow">
          <p className="text-sm text-slate-400">Active contracts</p>
          <p className="mt-3 text-3xl font-semibold text-white">{contracts.length}</p>
        </div>
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-5 shadow-glow">
          <p className="text-sm text-slate-400">Payment reminders</p>
          <p className="mt-3 text-3xl font-semibold text-white">{reminderCount}</p>
        </div>
      </section>

      {loading ? (
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow text-slate-400">Loading financial details…</div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6 shadow-glow">
            <h3 className="text-lg font-semibold text-white">Recent invoices</h3>
            <div className="mt-5 space-y-3">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{invoice.client}</p>
                      <p className="text-sm text-slate-400">{invoice.description}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      invoice.status === 'Paid' ? 'bg-emerald-500/15 text-emerald-300' : invoice.status === 'Due' ? 'bg-amber-500/15 text-amber-300' : 'bg-sky-500/15 text-sky-300'
                    }`}>{invoice.status}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
                    <span>{invoice.amount}</span>
                    <span>{invoice.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
            <h3 className="text-lg font-semibold text-white">Active contracts</h3>
            <div className="mt-5 space-y-3">
              {contracts.map((contract) => (
                <div key={contract.id} className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{contract.client}</p>
                      <p className="text-sm text-slate-400">{contract.type}</p>
                    </div>
                    <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-200">{contract.status}</span>
                  </div>
                  <div className="mt-4 text-sm text-slate-400">
                    <p>Signed: {contract.signedDate}</p>
                    <p>Renewal: {contract.renewalDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

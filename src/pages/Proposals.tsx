import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../components/AuthProvider';
import { fetchProposals, insertProposal, ProposalRecord } from '../services/crmService';
import { proposals as sampleProposals } from '../data/sample';

export default function Proposals() {
  const { user } = useAuth();
  const [jobTitle, setJobTitle] = useState('Upwork campaign strategist for SaaS launch');
  const [jobDescription, setJobDescription] = useState('Looking for a freelancer to create a proposal and outreach sequence for launch marketing. Must have Upwork success with SaaS clients and strong conversion copy.');
  const [generatedText, setGeneratedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [proposals, setProposals] = useState<ProposalRecord[]>([]);
  const [feedback, setFeedback] = useState('');

  const connected = useMemo(() => Boolean(user), [user]);

  useEffect(() => {
    if (!user) {
      setProposals(sampleProposals as ProposalRecord[]);
      return;
    }

    const loadProposals = async () => {
      setLoading(true);
      setError('');
      const { data, error } = await fetchProposals(user.id);
      if (error) {
        setError(error.message);
      } else {
        setProposals(data ?? []);
      }
      setLoading(false);
    };

    loadProposals();
  }, [user]);

  const handleGenerate = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setGeneratedText('');

    try {
      const response = await fetch('/.netlify/functions/generate-proposal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobTitle, jobDescription }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Unable to generate proposal');
      } else {
        setGeneratedText(data.proposal);
      }
    } catch (err) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProposal = async () => {
    if (!user) {
      setError('Sign in to save proposals.');
      return;
    }
    if (!generatedText) {
      setError('Generate a proposal first.');
      return;
    }

    setSaving(true);
    setError('');
    setFeedback('');

    const payload = {
      title: jobTitle,
      content: generatedText,
      client: 'Upwork client',
      score: 88,
    };

    const { data, error } = await insertProposal(user.id, payload);
    if (error) {
      setError(error.message);
    } else if (data?.length) {
      setProposals((current) => [data[0], ...current]);
      setFeedback('Proposal saved to Supabase.');
    }
    setSaving(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">AI proposal studio</h2>
            <p className="mt-1 text-sm text-slate-400">Generate tailored proposals, score job fit, and keep your library ready for bulk sends.</p>
          </div>
          <div className="inline-flex items-center gap-3">
            <button
              className="rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              onClick={handleGenerate}
              disabled={loading}
            >
              {loading ? 'Generating…' : 'Generate proposal'}
            </button>
            <button
              className="rounded-3xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
              onClick={handleSaveProposal}
              disabled={saving || !generatedText}
            >
              {saving ? 'Saving…' : 'Save draft'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow">
          <h3 className="text-lg font-semibold text-white">Job brief</h3>
          <form onSubmit={handleGenerate} className="space-y-4 mt-5">
            <div>
              <label className="block text-sm font-medium text-slate-300">Job title</label>
              <input
                value={jobTitle}
                onChange={(event) => setJobTitle(event.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300">Job details</label>
              <textarea
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                rows={5}
                className="mt-2 w-full rounded-3xl border border-slate-800/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-500"
              />
            </div>
          </form>
          {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}
          {feedback && <p className="mt-4 text-sm text-emerald-300">{feedback}</p>}
        </div>

        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
          <h3 className="text-lg font-semibold text-white">Generated proposal</h3>
          <div className="mt-5 min-h-[260px] rounded-3xl border border-slate-800/90 bg-slate-950/80 p-5 text-sm leading-6 text-slate-200">
            {generatedText ? <pre className="whitespace-pre-wrap">{generatedText}</pre> : <p className="text-slate-500">Your proposal will appear here after generation.</p>}
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {proposals.map((proposal) => (
          <div key={proposal.id} className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow transition hover:border-violet-500/40">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Saved proposal</p>
                <h3 className="mt-3 text-lg font-semibold text-white">{proposal.title}</h3>
                <p className="mt-2 text-sm text-slate-400">Client: {proposal.client}</p>
              </div>
              <div className="rounded-3xl bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-200">Score {proposal.score}</div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <span>{new Date(proposal.created_at).toLocaleDateString()}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
              <button className="rounded-full border border-slate-700 px-3 py-1 text-slate-300 transition hover:border-violet-500/60 hover:text-white">View details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

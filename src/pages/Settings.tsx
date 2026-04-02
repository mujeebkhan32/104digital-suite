import { useMemo, useState } from 'react';
import { useAuth } from '../components/AuthProvider';

export default function Settings() {
  const { user, loading, signInWithEmail, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const connected = useMemo(() => (user ? true : false), [user]);

  const handleSignIn = async (event) => {
    event.preventDefault();
    const { error } = await signInWithEmail(email);
    if (error) {
      setMessage(`Sign-in failed: ${error.message}`);
    } else {
      setMessage('Check your inbox for a magic link to sign in.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <h2 className="text-xl font-semibold text-white">Platform settings</h2>
        <p className="mt-1 text-sm text-slate-400">Configure Supabase auth, AI connectors, reporting, and team access.</p>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow">
          <h3 className="text-lg font-semibold text-white">Supabase auth</h3>
          <p className="mt-3 text-sm text-slate-400">Sign in with your email to sync leads, proposals, and workspace settings.</p>

          <div className="mt-5 space-y-4">
            {connected ? (
              <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4 text-sm text-slate-200">
                <p className="font-medium text-white">Signed in as</p>
                <p className="mt-1 text-slate-400">{user.email}</p>
                <button onClick={signOut} className="mt-4 rounded-3xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">Sign out</button>
              </div>
            ) : (
              <form onSubmit={handleSignIn} className="space-y-4">
                <label className="block text-sm font-medium text-slate-300">Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@agency.com"
                  className="w-full rounded-3xl border border-slate-800/90 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-violet-500"
                />
                <button type="submit" className="rounded-3xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">Send magic link</button>
                {message && <p className="text-sm text-slate-400">{message}</p>}
              </form>
            )}
            {loading && <p className="text-sm text-slate-500">Retrieving session...</p>}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
          <h3 className="text-lg font-semibold text-white">Integrations & roadmap</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            <li>• Connect Upwork accounts, GPT-4o AI, Google Sheets, and webhooks</li>
            <li>• 2026 AI proposal scoring, bulk sends, and Upwork budget fit models</li>
            <li>• White-label dashboards, competitor intelligence, and revenue forecasting</li>
            <li>• Future features: voice notes, contract negotiation assistance, profile optimization</li>
          </ul>
          <div className="mt-6 rounded-3xl border border-slate-800/90 bg-slate-950/70 p-4 text-sm text-slate-300">
            <p className="font-semibold text-white">Quick actions</p>
            <p className="mt-3">Enable Upwork sync, turn on Connects optimization, or add a webhook integration.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button className="rounded-3xl bg-slate-800 px-4 py-2 text-sm text-white transition hover:bg-violet-500/80">Enable Upwork sync</button>
              <button className="rounded-3xl bg-slate-800 px-4 py-2 text-sm text-white transition hover:bg-emerald-500/80">Turn on Connects optimizer</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

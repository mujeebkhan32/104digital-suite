import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-10 text-center shadow-glow">
      <h2 className="text-3xl font-semibold text-white">Page not found</h2>
      <p className="mt-3 text-sm text-slate-400">Looks like the route does not exist yet. Return to the dashboard to continue.</p>
      <Link to="/" className="mt-6 inline-flex rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">Back to dashboard</Link>
    </div>
  );
}

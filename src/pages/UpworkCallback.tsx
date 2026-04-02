import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { exchangeUpworkCode } from '../services/upworkAuthService';

export default function UpworkCallback() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('Connecting to Upwork...');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const code = searchParams.get('code');
    if (!code) {
      setStatus('No authorization code found.');
      setError('Missing code from Upwork callback.');
      return;
    }

    const completeOAuth = async () => {
      try {
        const result = await exchangeUpworkCode(code);
        if (result?.access_token) {
          setStatus('Upwork account connected successfully.');
          window.setTimeout(() => navigate('/upwork?connected=true'), 1200);
        } else {
          setStatus('Could not complete Upwork connection.');
          setError(result?.error || 'No access token returned.');
        }
      } catch (err) {
        setStatus('Failed to connect Upwork account.');
        setError(err instanceof Error ? err.message : 'Unknown error');
      }
    };

    completeOAuth();
  }, [navigate, searchParams]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-glow">
        <h2 className="text-xl font-semibold text-white">Upwork OAuth callback</h2>
        <p className="mt-2 text-sm text-slate-400">Finishing your Upwork account connection and returning to the integration dashboard.</p>
      </div>
      <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-glow">
        <p className="text-sm text-slate-200">{status}</p>
        {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
      </div>
    </div>
  );
}

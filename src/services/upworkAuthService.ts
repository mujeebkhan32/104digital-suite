const upworkOAuthBase = import.meta.env.VITE_UPWORK_API_BASE || '/.netlify/functions/upwork-oauth';

export async function getUpworkAuthorizationUrl(ownerId?: string) {
  const url = new URL(`${upworkOAuthBase}?action=start`, window.location.origin);
  if (ownerId) {
    url.searchParams.set('ownerId', ownerId);
  }

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new Error('Unable to initialize Upwork OAuth flow');
  }

  const data = await response.json();
  return data.authUrl;
}

export async function exchangeUpworkCode(code: string) {
  const response = await fetch(`${upworkOAuthBase}?action=callback&code=${encodeURIComponent(code)}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({ error: 'OAuth callback failed' }));
    throw new Error(data.error || 'Upwork OAuth callback failed');
  }

  return response.json();
}

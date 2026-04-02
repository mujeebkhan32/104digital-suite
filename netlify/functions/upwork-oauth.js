import { Buffer } from 'node:buffer';
import { createClient } from '@supabase/supabase-js';

const clientId = process.env.UPWORK_CLIENT_ID;
const clientSecret = process.env.UPWORK_CLIENT_SECRET;
const redirectUri = process.env.UPWORK_REDIRECT_URI;
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const authEndpoint = 'https://www.upwork.com/oauth2/authorize';
const tokenEndpoint = 'https://www.upwork.com/oauth2/token';

const buildResponse = (statusCode, payload) => ({
  statusCode,
  body: JSON.stringify(payload),
});

const supabaseAdmin = supabaseUrl && supabaseServiceKey ? createClient(supabaseUrl, supabaseServiceKey) : null;

export const handler = async (event) => {
  const action = event.queryStringParameters?.action;
  if (!action) {
    return buildResponse(400, { error: 'Missing OAuth action' });
  }

  if (action === 'start') {
    const ownerId = event.queryStringParameters?.ownerId;

    if (!clientId || !redirectUri) {
      const demoUrl = `${redirectUri || '/upwork/callback'}?code=demo-auth-code${ownerId ? `&state=${encodeURIComponent(ownerId)}` : ''}`;
      return buildResponse(200, {
        authUrl: demoUrl,
        warning: 'UPWORK_CLIENT_ID or UPWORK_REDIRECT_URI is not configured. Using demo redirect.',
      });
    }

    const stateValue = ownerId ? encodeURIComponent(ownerId) : '';
    const authUrl = `${authEndpoint}?response_type=code&client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=profile%20messages%20contracts${stateValue ? `&state=${stateValue}` : ''}`;
    return buildResponse(200, { authUrl });
  }

  if (action === 'callback') {
    const code = event.queryStringParameters?.code;
    const state = event.queryStringParameters?.state;
    const ownerId = state ? decodeURIComponent(state) : null;

    if (!code) {
      return buildResponse(400, { error: 'Missing authorization code' });
    }

    if (!clientId || !clientSecret || !redirectUri) {
      const demoAccount = {
        id: 'A-104',
        display_name: 'Upwork Demo Account',
        handle: 'upwork-demo',
        status: 'Connected',
        connected: true,
        connects_left: 35,
        leads_pending: 4,
        last_sync: 'Just now',
      };

      if (supabaseAdmin && ownerId) {
        await supabaseAdmin.from('upwork_accounts').upsert({
          owner_id: ownerId,
          upwork_account_id: `demo-${ownerId}`,
          display_name: demoAccount.display_name,
          handle: demoAccount.handle,
          status: demoAccount.status,
          connected: demoAccount.connected,
          connects_left: demoAccount.connects_left,
          leads_pending: demoAccount.leads_pending,
          last_sync: demoAccount.last_sync,
          access_token: 'demo-access-token',
          refresh_token: 'demo-refresh-token',
          token_expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        }, { onConflict: ['owner_id', 'upwork_account_id'] });
      }

      return buildResponse(200, {
        access_token: 'demo-access-token',
        refresh_token: 'demo-refresh-token',
        account: demoAccount,
        warning: 'OAuth secrets not configured; returning demo account data.',
      });
    }

    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
    }).toString();

    const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const tokenResponse = await fetch(tokenEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${basicAuth}`,
      },
      body,
    });

    if (!tokenResponse.ok) {
      const errorData = await tokenResponse.text();
      return buildResponse(tokenResponse.status, { error: 'Upwork token exchange failed', details: errorData });
    }

    const tokenData = await tokenResponse.json();
    const upworkAccount = {
      owner_id: ownerId,
      upwork_account_id: `upwork-${code}`,
      display_name: `Upwork account ${ownerId ? ownerId.slice(0, 6) : 'unknown'}`,
      handle: `upwork-${ownerId ? ownerId.slice(0, 6) : 'unknown'}`,
      status: 'Connected',
      connected: true,
      connects_left: 40,
      leads_pending: 0,
      last_sync: 'Just now',
      access_token: tokenData.access_token,
      refresh_token: tokenData.refresh_token,
      token_expires_at: tokenData.expires_in ? new Date(Date.now() + tokenData.expires_in * 1000).toISOString() : null,
    };

    if (supabaseAdmin && ownerId) {
      await supabaseAdmin.from('upwork_accounts').upsert(upworkAccount, { onConflict: ['owner_id', 'upwork_account_id'] });
    }

    return buildResponse(200, {
      access_token: tokenData.access_token,
      refresh_token: tokenData.refresh_token,
      expires_in: tokenData.expires_in,
      account: upworkAccount,
    });
  }

  return buildResponse(400, { error: 'Unknown OAuth action' });
};

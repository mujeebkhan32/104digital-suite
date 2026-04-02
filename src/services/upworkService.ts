import { supabase } from '../lib/supabaseClient';
import {
  competitorSignals as sampleCompetitorSignals,
  contracts as sampleContracts,
  invoices as sampleInvoices,
  leads as sampleLeads,
  threads as sampleThreads,
  upworkAccounts as sampleAccounts,
} from '../data/sample';
import type { LeadRecord } from './crmService';
import type { UpworkAccount, MessageThread, Invoice, Contract } from '../data/sample';

type UpworkAccountRow = {
  id: string;
  owner_id: string;
  upwork_account_id: string;
  display_name: string;
  handle: string;
  status: string;
  connected: boolean;
  connects_left: number;
  leads_pending: number;
  last_sync: string;
  access_token: string | null;
  refresh_token: string | null;
  token_expires_at: string | null;
};

const upworkApiBase = import.meta.env.VITE_UPWORK_API_BASE || '/.netlify/functions/upwork-sync';

async function queryUpwork(action: string, payload?: Record<string, unknown>) {
  try {
    const url = `${upworkApiBase}?action=${action}`;
    const response = await fetch(url, {
      method: payload ? 'POST' : 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      body: payload ? JSON.stringify(payload) : undefined,
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

function fallback<T>(data: T) {
  return Promise.resolve(data);
}

export async function fetchUpworkAccounts(ownerId?: string): Promise<UpworkAccount[]> {
  if (ownerId) {
    const { data, error } = await supabase
      .from<UpworkAccountRow>('upwork_accounts')
      .select('id, display_name, handle, status, connected, connects_left, leads_pending, last_sync')
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      return data.map((account) => ({
        id: account.id,
        name: account.display_name,
        handle: account.handle,
        status: account.status,
        connected: account.connected,
        connectsLeft: account.connects_left,
        leadsPending: account.leads_pending,
        lastSync: account.last_sync,
      }));
    }
  }

  const remote = await queryUpwork('accounts');
  return remote?.accounts ?? fallback(sampleAccounts);
}

export async function syncUpworkAccount(accountId: string, ownerId?: string): Promise<UpworkAccount | null> {
  if (ownerId) {
    const { data, error } = await supabase
      .from<UpworkAccountRow>('upwork_accounts')
      .update({ last_sync: 'Just now' })
      .eq('id', accountId)
      .eq('owner_id', ownerId)
      .select('id, display_name, handle, status, connected, connects_left, leads_pending, last_sync')
      .single();

    if (!error && data) {
      return {
        id: data.id,
        name: data.display_name,
        handle: data.handle,
        status: data.status,
        connected: data.connected,
        connectsLeft: data.connects_left,
        leadsPending: data.leads_pending,
        lastSync: data.last_sync,
      };
    }
  }

  const remote = await queryUpwork('syncAccount', { accountId });
  return remote?.account ?? sampleAccounts.find((item) => item.id === accountId) ?? null;
}

export async function fetchConnectsRecommendations() {
  const remote = await queryUpwork('connects');
  return remote?.recommendations ?? fallback({ recommendedBid: '$85-$120', weeklyProposalTarget: '8-12 tailored proposals' });
}

export async function fetchUpworkThreads(): Promise<MessageThread[]> {
  const remote = await queryUpwork('threads');
  return remote?.threads ?? fallback(sampleThreads);
}

export async function fetchCompetitorSignals() {
  const remote = await queryUpwork('competitors');
  return remote?.competitorSignals ?? fallback(sampleCompetitorSignals);
}

export async function fetchFinancialOverview(): Promise<{ invoices: Invoice[]; contracts: Contract[] }> {
  const remote = await queryUpwork('financials');
  return remote?.invoices && remote?.contracts
    ? { invoices: remote.invoices, contracts: remote.contracts }
    : fallback({ invoices: sampleInvoices, contracts: sampleContracts });
}

export async function importUpworkLeads(ownerId: string) {
  const remote = await queryUpwork('importLeads', { ownerId });
  const leads = (remote?.leads ?? sampleLeads).map((lead: { name: string; company: string; stage: string; value: string; last_activity?: string }) => ({
    owner_id: ownerId,
    name: lead.name,
    company: lead.company,
    stage: lead.stage,
    value: lead.value,
    last_activity: lead.last_activity ?? 'Imported from Upwork',
  })) as Omit<LeadRecord, 'id' | 'created_at'>[];

  const { data, error } = await supabase.from<LeadRecord>('leads').insert(leads).select('*');
  return { data, error };
}

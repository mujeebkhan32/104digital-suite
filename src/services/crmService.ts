import { supabase } from '../lib/supabaseClient';

export type LeadRecord = {
  id: string;
  owner_id: string;
  name: string;
  company: string;
  stage: string;
  value: string;
  last_activity: string;
  created_at: string;
};

export type ProposalRecord = {
  id: string;
  owner_id: string;
  title: string;
  content: string;
  client: string;
  score: number;
  created_at: string;
};

export async function fetchLeads(ownerId: string) {
  const { data, error } = await supabase
    .from<LeadRecord>('leads')
    .select('*')
    .eq('owner_id', ownerId)
    .order('created_at', { ascending: false });
  return { data, error };
}

export async function insertLead(ownerId: string, lead: Omit<LeadRecord, 'id' | 'owner_id' | 'created_at'>) {
  const { data, error } = await supabase.from<LeadRecord>('leads').insert([
    { owner_id: ownerId, ...lead },
  ]);
  return { data, error };
}

export async function fetchProposals(ownerId: string) {
  const { data, error } = await supabase
    .from<ProposalRecord>('proposals')
    .select('*')
    .eq('owner_id', ownerId)
    .order('created_at', { ascending: false });
  return { data, error };
}

export async function insertProposal(ownerId: string, payload: Omit<ProposalRecord, 'id' | 'owner_id' | 'created_at'>) {
  const { data, error } = await supabase.from<ProposalRecord>('proposals').insert([
    { owner_id: ownerId, ...payload },
  ]);
  return { data, error };
}

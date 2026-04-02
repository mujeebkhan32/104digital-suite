export interface Lead {
  id: string;
  owner_id?: string;
  name: string;
  company: string;
  stage: string;
  value: string;
  last_activity?: string;
  created_at?: string;
}

export interface MessageThread {
  id: string;
  contact: string;
  preview: string;
  updated: string;
  unread: number;
}

export interface UpworkAccount {
  id: string;
  name: string;
  handle: string;
  status: string;
  connected: boolean;
  connectsLeft: number;
  leadsPending: number;
  lastSync: string;
}

export interface Proposal {
  id: string;
  owner_id?: string;
  title: string;
  stage: string;
  client: string;
  sentAt: string;
  score: number;
  created_at?: string;
  content?: string;
}

export const upworkAccounts: UpworkAccount[] = [
  { id: 'A-101', name: 'Upwork Agency Pro', handle: 'upwork-agency', status: 'Connected', connected: true, connectsLeft: 42, leadsPending: 7, lastSync: '5m ago' },
  { id: 'A-102', name: 'SaaS Growth', handle: 'saas-growth', status: 'Connected', connected: true, connectsLeft: 18, leadsPending: 3, lastSync: '12m ago' },
  { id: 'A-103', name: 'Remote Pitch Lab', handle: 'remote-pitch', status: 'Pending', connected: false, connectsLeft: 0, leadsPending: 0, lastSync: 'Not synced' },
];

export const leads: Lead[] = [
  { id: 'L-001', owner_id: 'sample', name: 'Mia Chen', company: 'Acumen Studio', stage: 'Discovery', value: '$9,800', last_activity: '2h ago', created_at: '2026-03-26T10:46:00Z' },
  { id: 'L-002', owner_id: 'sample', name: 'Devin Khan', company: 'Upwork Growth', stage: 'Proposal', value: '$15,000', last_activity: 'Yesterday', created_at: '2026-03-24T14:12:00Z' },
  { id: 'L-003', owner_id: 'sample', name: 'Nova Labs', company: 'Nova Labs', stage: 'Negotiation', value: '$32,500', last_activity: 'Today', created_at: '2026-03-26T09:05:00Z' },
  { id: 'L-004', owner_id: 'sample', name: 'Jules Ortiz', company: 'BrandHive', stage: 'Won', value: '$6,500', last_activity: '3d ago', created_at: '2026-03-23T08:20:00Z' },
];

export const threads: MessageThread[] = [
  { id: 'T-101', contact: 'Kate Morgan', preview: 'Thanks, I reviewed the proposal and have a few questions…', updated: '12:18 PM', unread: 1 },
  { id: 'T-102', contact: 'Sanjay Patel', preview: 'Can we move the kickoff to next week?', updated: '11:02 AM', unread: 0 },
  { id: 'T-103', contact: 'Tara West', preview: 'Please send over the contract and payment terms.', updated: 'Yesterday', unread: 2 },
];

export const competitorSignals: { id: string; title: string; category: string; score: number; insight: string }[] = [
  { id: 'C-101', title: 'High-budget SaaS growth job', category: 'Job scoring', score: 94, insight: 'Competitors are bidding 15–25% higher but using stronger case-study positioning and AI follow-up templates.' },
  { id: 'C-102', title: 'Remote team expansion proposal', category: 'Pricing intelligence', score: 87, insight: 'Profile optimization and client history targeting is delivering a 30% better reply rate.' },
  { id: 'C-103', title: 'UX redesign pitch', category: 'Connects efficiency', score: 79, insight: 'Top competitors are allocating only 2 Connects per proposal and relying on targeted follow-ups.' },
];

export interface Invoice {
  id: string;
  client: string;
  description: string;
  amount: string;
  dueDate: string;
  status: 'Paid' | 'Due' | 'Reminder';
}

export interface Contract {
  id: string;
  client: string;
  type: string;
  status: string;
  signedDate: string;
  renewalDate: string;
}

export const invoices: Invoice[] = [
  { id: 'I-001', client: 'Acumen Studio', description: 'Upwork campaign audit', amount: '$3,200', dueDate: 'Apr 5', status: 'Due' },
  { id: 'I-002', client: 'CleverHire', description: 'Proposal library setup', amount: '$1,750', dueDate: 'Mar 28', status: 'Paid' },
  { id: 'I-003', client: 'ScaleHouse', description: 'Talent acquisition retainer', amount: '$8,400', dueDate: 'Apr 12', status: 'Reminder' },
];

export const contracts: Contract[] = [
  { id: 'C-001', client: 'Acumen Studio', type: 'Retainer agreement', status: 'Active', signedDate: 'Mar 15', renewalDate: 'Jun 15' },
  { id: 'C-002', client: 'CleverHire', type: 'Fixed-price package', status: 'Active', signedDate: 'Mar 9', renewalDate: 'Sep 9' },
  { id: 'C-003', client: 'ScaleHouse', type: 'Retainer + consulting', status: 'Active', signedDate: 'Mar 21', renewalDate: 'Jun 21' },
];

export const proposals: Proposal[] = [
  { id: 'P-502', owner_id: 'sample', title: 'Upwork Growth Campaign Audit', stage: 'Draft', client: 'ImpactWorks', sentAt: '—', score: 82, created_at: '2026-03-26T11:15:00Z', content: 'Audit the campaign with conversion optimization and follow-up sequence design.' },
  { id: 'P-503', owner_id: 'sample', title: 'Proposal Toolkit + Follow-up Sequence', stage: 'Sent', client: 'CleverHire', sentAt: '3d ago', score: 91, created_at: '2026-03-23T09:30:00Z', content: 'Create a proposal toolkit with automated follow-up cadences and AI scoring.' },
  { id: 'P-504', owner_id: 'sample', title: 'Full-cycle Talent Acquisition Support', stage: 'Accepted', client: 'ScaleHouse', sentAt: '6d ago', score: 97, created_at: '2026-03-20T17:45:00Z', content: 'End-to-end talent acquisition support for remote hiring and onboarding.' },
];

export const handler = async (event) => {
  const action = event.queryStringParameters?.action;
  let body = {};
  try {
    body = event.body ? JSON.parse(event.body) : {};
  } catch (error) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Invalid JSON body' }),
    };
  }

  const sampleAccounts = [
    { id: 'A-101', name: 'Upwork Agency Pro', handle: 'upwork-agency', status: 'Connected', connected: true, connectsLeft: 42, leadsPending: 7, lastSync: '5m ago' },
    { id: 'A-102', name: 'SaaS Growth', handle: 'saas-growth', status: 'Connected', connected: true, connectsLeft: 18, leadsPending: 3, lastSync: '12m ago' },
    { id: 'A-103', name: 'Remote Pitch Lab', handle: 'remote-pitch', status: 'Pending', connected: false, connectsLeft: 0, leadsPending: 0, lastSync: 'Not synced' },
  ];

  const sampleThreads = [
    { id: 'T-101', contact: 'Kate Morgan', preview: 'Thanks, I reviewed the proposal and have a few questions…', updated: '12:18 PM', unread: 1 },
    { id: 'T-102', contact: 'Sanjay Patel', preview: 'Can we move the kickoff to next week?', updated: '11:02 AM', unread: 0 },
    { id: 'T-103', contact: 'Tara West', preview: 'Please send over the contract and payment terms.', updated: 'Yesterday', unread: 2 },
  ];

  const sampleCompetitorSignals = [
    { id: 'C-101', title: 'High-budget SaaS growth job', category: 'Job scoring', score: 94, insight: 'Competitors are bidding 15–25% higher but using stronger case-study positioning and AI follow-up templates.' },
    { id: 'C-102', title: 'Remote team expansion proposal', category: 'Pricing intelligence', score: 87, insight: 'Profile optimization and client history targeting is delivering a 30% better reply rate.' },
    { id: 'C-103', title: 'UX redesign pitch', category: 'Connects efficiency', score: 79, insight: 'Top competitors are allocating only 2 Connects per proposal and relying on targeted follow-ups.' },
  ];

  const sampleInvoices = [
    { id: 'I-001', client: 'Acumen Studio', description: 'Upwork campaign audit', amount: '$3,200', dueDate: 'Apr 5', status: 'Due' },
    { id: 'I-002', client: 'CleverHire', description: 'Proposal library setup', amount: '$1,750', dueDate: 'Mar 28', status: 'Paid' },
    { id: 'I-003', client: 'ScaleHouse', description: 'Talent acquisition retainer', amount: '$8,400', dueDate: 'Apr 12', status: 'Reminder' },
  ];

  const sampleContracts = [
    { id: 'C-001', client: 'Acumen Studio', type: 'Retainer agreement', status: 'Active', signedDate: 'Mar 15', renewalDate: 'Jun 15' },
    { id: 'C-002', client: 'CleverHire', type: 'Fixed-price package', status: 'Active', signedDate: 'Mar 9', renewalDate: 'Sep 9' },
    { id: 'C-003', client: 'ScaleHouse', type: 'Retainer + consulting', status: 'Active', signedDate: 'Mar 21', renewalDate: 'Jun 21' },
  ];

  const sampleImportedLeads = [
    { name: 'Nora Patel', company: 'Elevate Labs', stage: 'Discovery', value: '$12,500', last_activity: 'Just imported' },
    { name: 'Marcus Lee', company: 'LaunchGrid', stage: 'Proposal', value: '$8,900', last_activity: 'Just imported' },
  ];

  const buildResponse = (statusCode, payload) => ({
    statusCode,
    body: JSON.stringify(payload),
  });

  if (!action) {
    return buildResponse(400, { error: 'Missing Upwork action' });
  }

  switch (action) {
    case 'accounts':
      return buildResponse(200, { accounts: sampleAccounts });
    case 'syncAccount': {
      const accountId = body?.accountId;
      if (!accountId) {
        return buildResponse(400, { error: 'Missing accountId' });
      }
      const account = sampleAccounts.find((item) => item.id === accountId) || sampleAccounts[0];
      return buildResponse(200, {
        account: {
          ...account,
          status: 'Connected',
          connected: true,
          lastSync: 'Just now',
          connectsLeft: account.connectsLeft > 0 ? account.connectsLeft - 1 : 0,
          leadsPending: account.leadsPending + 1,
        },
      });
    }
    case 'threads':
      return buildResponse(200, { threads: sampleThreads });
    case 'connects':
      return buildResponse(200, {
        recommendations: {
          recommendedBid: '$85-$120',
          weeklyProposalTarget: '8-12 tailored proposals',
        },
      });
    case 'competitors':
      return buildResponse(200, { competitorSignals: sampleCompetitorSignals });
    case 'financials':
      return buildResponse(200, { invoices: sampleInvoices, contracts: sampleContracts });
    case 'importLeads':
      return buildResponse(200, { leads: sampleImportedLeads });
    default:
      return buildResponse(400, { error: 'Unknown Upwork action' });
  }
};

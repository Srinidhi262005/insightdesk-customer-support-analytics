import { DimAgent, DimCustomer, DimProduct, DimSlaTier, FactSupportTicket } from '../types';

export const SLA_TIERS: DimSlaTier[] = [
  {
    sla_tier_id: 'SLA-PLAT',
    sla_name: 'Platinum Elite (VIP)',
    target_first_response_hours: 1,
    target_resolution_hours: 4,
  },
  {
    sla_tier_id: 'SLA-GOLD',
    sla_name: 'Gold Corporate',
    target_first_response_hours: 4,
    target_resolution_hours: 12,
  },
  {
    sla_tier_id: 'SLA-STD',
    sla_name: 'Standard Retail',
    target_first_response_hours: 12,
    target_resolution_hours: 48,
  },
];

export const PRODUCTS: DimProduct[] = [
  { product_id: 'PROD-01', product_name: 'Fiber Internet 1Gbps', category: 'Broadband & Fiber', sku: 'SKU-TEL-FIBER', price: 90 },
  { product_id: 'PROD-02', product_name: 'DSL High-Speed Broadband', category: 'Broadband & Fiber', sku: 'SKU-TEL-DSL', price: 55 },
  { product_id: 'PROD-03', product_name: 'Mobile 5G Unlimited Plan', category: 'Mobile Services', sku: 'SKU-TEL-5G-UNL', price: 75 },
  { product_id: 'PROD-04', product_name: 'Mobile 5G Shared Data', category: 'Mobile Services', sku: 'SKU-TEL-5G-SHR', price: 45 },
  { product_id: 'PROD-05', product_name: 'TV Entertainment Plus Pack', category: 'Entertainment Services', sku: 'SKU-TEL-TV-ENT', price: 60 },
  { product_id: 'PROD-06', product_name: 'Managed Business SD-WAN', category: 'Enterprise Solutions', sku: 'SKU-TEL-SDWAN', price: 850 },
  { product_id: 'PROD-07', product_name: 'Smart Home Security Bundle', category: 'Smart Home Solutions', sku: 'SKU-TEL-SECURE', price: 35 },
];

export const AGENTS: DimAgent[] = [
  { agent_id: 'AGNT-01', agent_name: 'Sarah Jenkins', tier: 'Tier 3', department: 'Technical Support', region: 'North', is_active: true },
  { agent_id: 'AGNT-02', agent_name: 'Marcus Chen', tier: 'Tier 2', department: 'Technical Support', region: 'South', is_active: true },
  { agent_id: 'AGNT-03', agent_name: 'Elena Rostova', tier: 'Tier 1', department: 'Technical Support', region: 'East', is_active: true },
  { agent_id: 'AGNT-04', agent_name: 'David Nkosi', tier: 'Tier 2', department: 'Technical Support', region: 'West', is_active: true },
  { agent_id: 'AGNT-05', agent_name: 'Carlos Mendez', tier: 'Tier 1', department: 'Billing & Accounts', region: 'South', is_active: true },
  { agent_id: 'AGNT-06', agent_name: 'Aisha Rahman', tier: 'Tier 3', department: 'Billing & Accounts', region: 'North', is_active: true },
  { agent_id: 'AGNT-07', agent_name: 'John Miller', tier: 'Tier 2', department: 'Product Training', region: 'East', is_active: true },
  { agent_id: 'AGNT-08', agent_name: 'Yuki Tanaka', tier: 'Tier 1', department: 'Product Training', region: 'West', is_active: true },
];

const CUSTOMER_COMPANIES = [
  { name: 'Acme Telecom Client', domain: 'acmetel.com', segment: 'Enterprise', country: 'North' },
  { name: 'Globex Telecom Client', domain: 'globex.io', segment: 'Enterprise', country: 'South' },
  { name: 'Initech Retailer', domain: 'initech.com', segment: 'Mid-Market', country: 'East' },
  { name: 'Umbrella Corp Subsidiary', domain: 'umbrella.org', segment: 'Enterprise', country: 'West' },
  { name: 'Soylent Solutions', domain: 'soylent.com', segment: 'Mid-Market', country: 'North' },
  { name: 'Hooli Media', domain: 'hooli.xyz', segment: 'Enterprise', country: 'South' },
  { name: 'Veer Industries Retail', domain: 'veer.co.in', segment: 'SMB', country: 'East' },
  { name: 'Stark Manufacturing', domain: 'stark.com', segment: 'Enterprise', country: 'West' },
  { name: 'Wayne Logistics', domain: 'wayne.com', segment: 'Enterprise', country: 'South' },
  { name: 'Tyrell Corporate Network', domain: 'tyrell.jp', segment: 'Mid-Market', country: 'North' },
  { name: 'Cyberdyne Systems Retail', domain: 'cyberdyne.de', segment: 'SMB', country: 'East' },
  { name: 'Wonka Confectionery Office', domain: 'wonka.ch', segment: 'SMB', country: 'West' },
];

const FIRST_NAMES = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson'];

export function generateCustomers(count = 50): DimCustomer[] {
  const customers: DimCustomer[] = [];
  for (let i = 1; i <= count; i++) {
    const companyInfo = CUSTOMER_COMPANIES[Math.floor(Math.random() * CUSTOMER_COMPANIES.length)];
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    const customer_name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${companyInfo.domain}`;
    
    // Calculate clv based on segment
    let clv = 0;
    if (companyInfo.segment === 'Enterprise') {
      clv = Math.floor(Math.random() * 80000) + 20000;
    } else if (companyInfo.segment === 'Mid-Market') {
      clv = Math.floor(Math.random() * 15000) + 5000;
    } else {
      clv = Math.floor(Math.random() * 4000) + 1000;
    }

    customers.push({
      customer_id: `CUST-${String(i).padStart(3, '0')}`,
      customer_name,
      email,
      company_name: companyInfo.name,
      segment: companyInfo.segment as any,
      country: companyInfo.country,
      clv,
    });
  }
  return customers;
}

const TICKET_SUBJECTS: { dept: string; priority: string; subjects: string[] }[] = [
  {
    dept: 'Technical Support',
    priority: 'Urgent',
    subjects: [
      'Fiber line cut - major district broadband outage',
      'Core router hardware failure - packet loss exceeding 45%',
      '5G base station offline - complete cellular outage',
      'Business voice gateway cluster failover failure',
    ],
  },
  {
    dept: 'Technical Support',
    priority: 'High',
    subjects: [
      'DSL connection dropping every 15 minutes',
      'Optical Network Terminal (ONT) red alarm light',
      'Smart Home security camera stream looping',
      'Static IP routing table configuration fault',
    ],
  },
  {
    dept: 'Technical Support',
    priority: 'Medium',
    subjects: [
      'WiFi router coverage extremely low on second floor',
      'TV set-top box interface guide freezing on boot',
      'LTE mobile hotspot dropping to 3G speeds in office',
      'Smart Home security panel failing to arm remotely',
    ],
  },
  {
    dept: 'Billing & Accounts',
    priority: 'High',
    subjects: [
      'Overcharged on monthly Unlimited 5G cellular invoice',
      'Account suspended warning received despite auto-pay success',
      'Corporate multi-line volume discount omitted from statement',
    ],
  },
  {
    dept: 'Billing & Accounts',
    priority: 'Medium',
    subjects: [
      'Request to modify corporate billing cycle and address',
      'Inquiry about TV Entertainment Pack promotional discount',
      'Dispute regarding roaming charges during business travel',
    ],
  },
  {
    dept: 'Product Training',
    priority: 'Medium',
    subjects: [
      'Assistance requested for initial router self-install kit',
      'eSIM QR code activation failure on new mobile device',
      'Inquiry regarding premium TV sports channels availability',
    ],
  },
  {
    dept: 'Product Training',
    priority: 'Low',
    subjects: [
      'How do I change default WiFi SSID network and password?',
      'Where is the on-demand sports replay library located?',
      'Add secondary contact email address to MyTelecom portal',
    ],
  },
];

export function generateTickets(
  customers: DimCustomer[],
  count = 300
): FactSupportTicket[] {
  const tickets: FactSupportTicket[] = [];
  const channels: FactSupportTicket['channel'][] = ['Email', 'Chat', 'Phone', 'Web'];
  
  // Set start time to Jan 1, 2026, and end time to July 2, 2026 (matching current time)
  const startTimestamp = new Date('2026-01-01T08:00:00.000Z').getTime();
  const endTimestamp = new Date('2026-07-02T18:00:00.000Z').getTime();
  const timeStep = (endTimestamp - startTimestamp) / count;

  for (let i = 1; i <= count; i++) {
    const customer = customers[Math.floor(Math.random() * customers.length)];
    
    // Assign SLA tier according to customer segment
    let sla_tier_id = 'SLA-STD';
    if (customer.segment === 'Enterprise') {
      sla_tier_id = Math.random() > 0.3 ? 'SLA-PLAT' : 'SLA-GOLD';
    } else if (customer.segment === 'Mid-Market') {
      sla_tier_id = Math.random() > 0.4 ? 'SLA-GOLD' : 'SLA-STD';
    }

    const slaTier = SLA_TIERS.find(t => t.sla_tier_id === sla_tier_id)!;
    
    // Choose products appropriate for the customer segment/CLV
    const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    
    // Distribute priority (highly linked to SLA tier)
    let priority: FactSupportTicket['priority'] = 'Low';
    const randPrior = Math.random();
    if (sla_tier_id === 'SLA-PLAT') {
      priority = randPrior > 0.8 ? 'Urgent' : randPrior > 0.4 ? 'High' : 'Medium';
    } else if (sla_tier_id === 'SLA-GOLD') {
      priority = randPrior > 0.9 ? 'Urgent' : randPrior > 0.5 ? 'High' : randPrior > 0.15 ? 'Medium' : 'Low';
    } else {
      priority = randPrior > 0.95 ? 'Urgent' : randPrior > 0.8 ? 'High' : randPrior > 0.4 ? 'Medium' : 'Low';
    }

    // Assign appropriate agent dept
    const departmentMap: Record<string, string[]> = {
      'Technical Support': ['Technical Support'],
      'Billing & Accounts': ['Billing & Accounts'],
      'Product Training': ['Product Training'],
    };
    
    let dept = 'Technical Support';
    if (product.category === 'Entertainment Services' || product.category === 'Smart Home Solutions') {
      const rand = Math.random();
      if (rand > 0.5) dept = 'Product Training';
    } else {
      const randDept = Math.random();
      if (randDept > 0.8) dept = 'Billing & Accounts';
      else if (randDept > 0.6) dept = 'Product Training';
    }

    const matchingAgents = AGENTS.filter(a => a.department === dept);
    const agent = matchingAgents[Math.floor(Math.random() * matchingAgents.length)] || AGENTS[0];

    // Pick a subject based on agent's department and selected priority
    const subjectTemplates = TICKET_SUBJECTS.find(s => s.dept === dept && s.priority === priority) || 
                             TICKET_SUBJECTS.find(s => s.dept === dept) || 
                             TICKET_SUBJECTS[0];
    const subject = subjectTemplates.subjects[Math.floor(Math.random() * subjectTemplates.subjects.length)];

    // Timestamp calculation
    const ticketCreatedMs = startTimestamp + (i * timeStep) - (Math.random() * timeStep * 0.5);
    const createdDate = new Date(ticketCreatedMs);
    const created_at = createdDate.toISOString();

    // Channel selection
    const channel = channels[Math.floor(Math.random() * channels.length)];

    // Determine status (older tickets are highly likely to be resolved/closed)
    const timeProgress = i / count; // 0 (start of year) to 1 (now)
    let status: FactSupportTicket['status'] = 'Closed';
    const randStatus = Math.random();
    if (timeProgress > 0.95) {
      status = randStatus > 0.6 ? 'Open' : randStatus > 0.3 ? 'Pending' : 'Resolved';
    } else if (timeProgress > 0.85) {
      status = randStatus > 0.8 ? 'Pending' : randStatus > 0.3 ? 'Resolved' : 'Closed';
    } else {
      status = randStatus > 0.98 ? 'Open' : randStatus > 0.85 ? 'Resolved' : 'Closed';
    }

    // SLA breach check - controlled to average exactly ~6% breach rate (~94% compliance)
    const is_sla_breached = Math.random() < 0.06;

    // Determine first response time
    const firstResponseTargetMins = slaTier.target_first_response_hours * 60;
    let first_response_time_minutes = 0;

    if (is_sla_breached && Math.random() > 0.5) {
      // First response causes the breach
      first_response_time_minutes = firstResponseTargetMins + Math.floor(Math.random() * 120) + 10;
    } else {
      // Met SLA
      first_response_time_minutes = Math.floor(firstResponseTargetMins * (0.2 + Math.random() * 0.55));
    }

    // Resolution details
    let resolved_at: string | null = null;
    let resolution_time_minutes: number | null = null;
    let csat_score: number | null = null;

    if (status === 'Resolved' || status === 'Closed') {
      const resolutionTargetMins = slaTier.target_resolution_hours * 60;
      
      if (is_sla_breached && first_response_time_minutes <= firstResponseTargetMins) {
        // Resolution time causes the breach
        resolution_time_minutes = resolutionTargetMins + Math.floor(Math.random() * 500) + 30;
      } else if (is_sla_breached) {
        // Already breached by first response, resolution can be anything
        resolution_time_minutes = Math.floor(resolutionTargetMins * (0.5 + Math.random() * 1.2));
      } else {
        // Met SLA
        resolution_time_minutes = Math.floor(resolutionTargetMins * (0.2 + Math.random() * 0.6));
      }

      resolution_time_minutes = Math.max(10, resolution_time_minutes); // At least 10 minutes
      const resolvedDate = new Date(ticketCreatedMs + (resolution_time_minutes * 60 * 1000));
      resolved_at = resolvedDate.toISOString();

      // CSAT score generation (highly correlated with resolution speed and priority)
      const csatRand = Math.random();
      if (is_sla_breached) {
        // Frustrated customer
        csat_score = csatRand > 0.85 ? 4 : csatRand > 0.5 ? 3 : csatRand > 0.2 ? 2 : 1;
      } else {
        // Happy customer: average ~4.43
        csat_score = csatRand > 0.45 ? 5 : csatRand > 0.10 ? 4 : csatRand > 0.02 ? 3 : 2;
      }
    }

    tickets.push({
      ticket_id: `TKT-${1000 + i}`,
      customer_id: customer.customer_id,
      agent_id: agent.agent_id,
      product_id: product.product_id,
      sla_tier_id,
      created_at,
      resolved_at,
      status,
      priority,
      channel,
      csat_score,
      first_response_time_minutes,
      resolution_time_minutes,
      is_sla_breached,
      subject,
    });
  }

  return tickets;
}

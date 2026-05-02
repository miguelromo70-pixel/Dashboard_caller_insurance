export type LeadStatus = 'HOT' | 'WARM' | 'COLD' | 'DQ';
export type LeadSource = 'Google Ads' | 'Meta Ads' | 'Outbound CSV' | 'Referral';
export type Product = 'Auto' | 'Home' | 'Bundle';
export type Channel = 'Inbound · Call' | 'Outbound · SMS' | 'Outbound · Email' | 'Outbound · Call';
export type Language = 'EN' | 'ES';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  zip: string;
  city: string;
  language: Language;
  product: Product;
  status: LeadStatus;
  source: LeadSource;
  channel: Channel;
  score: number; // 0-100
  premium?: number;
  renewalDays?: number;
  createdAt: Date;
  lastContactAt: Date;
  qualifiers: {
    inIllinois: boolean;
    decisionMaker: boolean;
    hasAssetData: boolean;
    acceptsHumanCall: boolean;
    notDNC: boolean;
  };
  boosters: string[];
  disqualifiers: string[];
  summary: string;
}

const CHICAGO_ZIPS = [
  { zip: '60601', city: 'Loop' },
  { zip: '60606', city: 'West Loop' },
  { zip: '60611', city: 'Streeterville' },
  { zip: '60618', city: 'North Center' },
  { zip: '60622', city: 'Wicker Park' },
  { zip: '60625', city: 'Lincoln Square' },
  { zip: '60629', city: 'Chicago Lawn' },
  { zip: '60632', city: 'Brighton Park' },
  { zip: '60639', city: 'Belmont Cragin' },
  { zip: '60647', city: 'Logan Square' },
  { zip: '60804', city: 'Cicero' },
  { zip: '60707', city: 'Elmwood Park' },
];

const FIRST_NAMES_ES = ['María', 'José', 'Carlos', 'Ana', 'Luis', 'Sofía', 'Miguel', 'Carmen', 'Javier', 'Lucía', 'Diego', 'Valeria'];
const FIRST_NAMES_EN = ['Michael', 'Jessica', 'David', 'Sarah', 'Robert', 'Emily', 'James', 'Ashley', 'Brian', 'Megan'];
const LAST_NAMES_ES = ['Rodríguez', 'García', 'Martínez', 'López', 'Hernández', 'Gómez', 'Ramírez', 'Torres', 'Flores', 'Rivera'];
const LAST_NAMES_EN = ['Johnson', 'Smith', 'Williams', 'Brown', 'Davis', 'Miller', 'Wilson', 'Anderson', 'Thompson', 'White'];

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

function makeLead(i: number): Lead {
  const seed = i * 9301 + 49297;
  const isES = seed % 10 < 6; // 60% ES (realistic for Chicago Hispanic neighborhoods)
  const fn = isES ? pick(FIRST_NAMES_ES, seed) : pick(FIRST_NAMES_EN, seed);
  const ln = isES ? pick(LAST_NAMES_ES, seed >> 2) : pick(LAST_NAMES_EN, seed >> 2);
  const z = pick(CHICAGO_ZIPS, seed >> 3);
  const products: Product[] = ['Auto', 'Auto', 'Auto', 'Home', 'Bundle'];
  const product = pick(products, seed >> 4);
  const sources: LeadSource[] = ['Google Ads', 'Google Ads', 'Meta Ads', 'Meta Ads', 'Outbound CSV', 'Outbound CSV', 'Referral'];
  const source = pick(sources, seed >> 5);
  const channels: Channel[] = source.startsWith('Outbound')
    ? ['Outbound · SMS', 'Outbound · Email', 'Outbound · Call']
    : ['Inbound · Call'];
  const channel = pick(channels, seed >> 6);

  const score = ((seed >> 7) % 100);
  let status: LeadStatus;
  if (score >= 78) status = 'HOT';
  else if (score >= 55) status = 'WARM';
  else if (score >= 30) status = 'COLD';
  else status = 'DQ';

  const allBoosters = [
    'Renews in 30 days',
    'Bundle Auto + Home',
    'Multiple vehicles',
    'No DUI or accidents',
    'Mentioned premium increase',
    'Active mortgage requires insurance',
    'Comparing with another quote',
  ];
  const allDQ = ['Outside Illinois', 'Recent DUI', 'No driver license', 'Just browsing', 'Asked DNC'];

  const boosters: string[] = [];
  if (status === 'HOT') boosters.push(allBoosters[seed % 7], allBoosters[(seed + 2) % 7]);
  else if (status === 'WARM') boosters.push(allBoosters[seed % 7]);

  const disqualifiers: string[] = [];
  if (status === 'DQ') disqualifiers.push(allDQ[seed % allDQ.length]);

  const phone = `(312) ${300 + (seed % 600)}-${1000 + (seed % 8999)}`;
  const email = `${fn.toLowerCase().replace(/[áéíóú]/g, (c) => 'aeiou'['áéíóú'.indexOf(c)])}.${ln.toLowerCase().replace(/[áéíóú]/g, (c) => 'aeiou'['áéíóú'.indexOf(c)])}@${['gmail.com', 'yahoo.com', 'hotmail.com'][seed % 3]}`;

  const minutesAgo = (seed % 4320); // up to 3 days
  const createdAt = new Date(Date.now() - minutesAgo * 60_000);
  const lastContactAt = new Date(Date.now() - (minutesAgo % 600) * 60_000);

  const summary =
    status === 'HOT'
      ? `Renews in ${10 + (seed % 50)} days with ${pick(['GEICO', 'State Farm', 'Progressive', 'Allstate'], seed)}. Reported premium increase. Decision-maker confirmed.`
      : status === 'WARM'
      ? `Comparing quotes for ${product.toLowerCase()}. Asked us to call back in the afternoon.`
      : status === 'COLD'
      ? `Still in exploration stage. No upcoming renewal or clear urgency.`
      : `${disqualifiers[0] || 'Does not meet requirements'}. Manual review queue.`;

  return {
    id: `LD-${(10000 + i).toString()}`,
    name: `${fn} ${ln}`,
    phone,
    email,
    zip: z.zip,
    city: z.city,
    language: isES ? 'ES' : 'EN',
    product,
    status,
    source,
    channel,
    score,
    premium: 80 + (seed % 240),
    renewalDays: status === 'HOT' ? 10 + (seed % 50) : status === 'WARM' ? 30 + (seed % 60) : undefined,
    createdAt,
    lastContactAt,
    qualifiers: {
      inIllinois: status !== 'DQ' || disqualifiers[0] !== 'Outside Illinois',
      decisionMaker: status !== 'DQ',
      hasAssetData: status === 'HOT' || status === 'WARM',
      acceptsHumanCall: status !== 'DQ',
      notDNC: !disqualifiers.includes('Asked DNC'),
    },
    boosters,
    disqualifiers,
    summary,
  };
}

export const LEADS: Lead[] = Array.from({ length: 42 }, (_, i) => makeLead(i));

export function computeKpis() {
  const total = LEADS.length;
  const hot = LEADS.filter((l) => l.status === 'HOT').length;
  const warm = LEADS.filter((l) => l.status === 'WARM').length;
  const cold = LEADS.filter((l) => l.status === 'COLD').length;
  const dq = LEADS.filter((l) => l.status === 'DQ').length;
  const transferRate = ((hot + warm) / total) * 100;
  return { total, hot, warm, cold, dq, transferRate };
}

// Conversion funnel: contacted -> responded -> qualified -> transferred -> issued
export const FUNNEL = [
  { stage: 'Contacted', value: 1240, fill: '#dc2626' },
  { stage: 'Responded', value: 612, fill: '#ef4444' },
  { stage: 'Qualified', value: 318, fill: '#f87171' },
  { stage: 'Transferred', value: 187, fill: '#fca5a5' },
  { stage: 'Policies issued', value: 64, fill: '#fecaca' },
];

export const TREND_14D = Array.from({ length: 14 }, (_, i) => {
  const seed = i * 173 + 11;
  return {
    day: `D${i + 1}`,
    hot: 4 + (seed % 9),
    warm: 8 + (seed % 14),
    cold: 5 + (seed % 11),
    transfers: 3 + (seed % 7),
  };
});

export const SOURCE_BREAKDOWN = [
  { name: 'Google Ads', leads: 412, cpl: 38, color: '#dc2626' },
  { name: 'Meta Ads', leads: 287, cpl: 29, color: '#ef4444' },
  { name: 'Outbound CSV', leads: 318, cpl: 6, color: '#737373' },
  { name: 'Referrals', leads: 99, cpl: 0, color: '#a3a3a3' },
];

export interface ActivityEvent {
  id: string;
  type: 'call_in' | 'call_out' | 'sms' | 'email' | 'transfer' | 'booked' | 'dnc';
  leadName: string;
  detail: string;
  at: Date;
  status?: LeadStatus;
}

export const ACTIVITY: ActivityEvent[] = [
  { id: 'A1', type: 'transfer', leadName: 'María Rodríguez', detail: 'Warm transfer to agent · score 92 (HOT)', at: new Date(Date.now() - 2 * 60_000), status: 'HOT' },
  { id: 'A2', type: 'call_in', leadName: 'Michael Johnson', detail: 'Inbound call · Google Ads · ZIP 60611', at: new Date(Date.now() - 8 * 60_000), status: 'WARM' },
  { id: 'A3', type: 'sms', leadName: 'Carlos Martínez', detail: 'Replied SMS day 3 · asked us to call tomorrow', at: new Date(Date.now() - 14 * 60_000), status: 'WARM' },
  { id: 'A4', type: 'booked', leadName: 'Sarah Davis', detail: 'Appointment scheduled for tomorrow 3:00 PM', at: new Date(Date.now() - 22 * 60_000), status: 'HOT' },
  { id: 'A5', type: 'dnc', leadName: 'Luis Hernández', detail: 'Replied STOP · added to Do-Not-Call', at: new Date(Date.now() - 35 * 60_000), status: 'DQ' },
  { id: 'A6', type: 'email', leadName: 'Ashley White', detail: 'Email opened · Bundle Q2 campaign', at: new Date(Date.now() - 47 * 60_000), status: 'COLD' },
  { id: 'A7', type: 'call_out', leadName: 'Diego Flores', detail: 'AI outbound call · 4th attempt no answer', at: new Date(Date.now() - 65 * 60_000), status: 'COLD' },
  { id: 'A8', type: 'transfer', leadName: 'Emily Brown', detail: 'Warm transfer · Auto+Home bundle · score 88 (HOT)', at: new Date(Date.now() - 88 * 60_000), status: 'HOT' },
];

export interface Campaign {
  id: string;
  name: string;
  type: 'Inbound' | 'Outbound';
  channel: string;
  status: 'Active' | 'Paused' | 'Draft';
  leads: number;
  qualified: number;
  spend?: number;
  cpl?: number;
}

export const CAMPAIGNS: Campaign[] = [
  { id: 'C1', name: 'Auto Insurance Chicago · ES', type: 'Inbound', channel: 'Google Ads', status: 'Active', leads: 287, qualified: 132, spend: 9840, cpl: 34 },
  { id: 'C2', name: 'Bundle Auto+Home · EN', type: 'Inbound', channel: 'Meta Ads', status: 'Active', leads: 198, qualified: 84, spend: 6120, cpl: 31 },
  { id: 'C4', name: 'List Q2 · Upcoming renewals', type: 'Outbound', channel: 'SMS + Email + Call', status: 'Active', leads: 1840, qualified: 412, cpl: 6 },
  { id: 'C5', name: 'List Q1 · Reactivation', type: 'Outbound', channel: 'SMS', status: 'Paused', leads: 920, qualified: 88, cpl: 4 },
  { id: 'C6', name: 'Home Insurance · New mortgage', type: 'Inbound', channel: 'Google Ads', status: 'Draft', leads: 0, qualified: 0, spend: 0, cpl: 0 },
];

export interface CallRecord {
  id: string;
  leadName: string;
  direction: 'inbound' | 'outbound';
  duration: number; // seconds
  language: Language;
  status: LeadStatus;
  score: number;
  outcome: 'Transferred' | 'Scheduled' | 'Voicemail' | 'No answer' | 'Nurture' | 'DNC';
  at: Date;
}

export const CALLS: CallRecord[] = Array.from({ length: 18 }, (_, i) => {
  const lead = LEADS[i % LEADS.length];
  const outcomes: CallRecord['outcome'][] = ['Transferred', 'Scheduled', 'Voicemail', 'No answer', 'Nurture', 'DNC'];
  return {
    id: `CALL-${20000 + i}`,
    leadName: lead.name,
    direction: lead.channel.startsWith('Inbound') ? 'inbound' : 'outbound',
    duration: 30 + ((i * 47) % 480),
    language: lead.language,
    status: lead.status,
    score: lead.score,
    outcome: outcomes[i % outcomes.length],
    at: new Date(Date.now() - i * 11 * 60_000),
  };
});

export interface MessageThread {
  id: string;
  leadName: string;
  channel: 'SMS' | 'Email';
  preview: string;
  unread: number;
  at: Date;
  language: Language;
  messages: { from: 'lead' | 'bot' | 'agent'; text: string; at: Date }[];
}

export const THREADS: MessageThread[] = [
  {
    id: 'T1',
    leadName: 'María Rodríguez',
    channel: 'SMS',
    preview: 'Sí, llámeme mañana después de las 5pm',
    unread: 2,
    at: new Date(Date.now() - 3 * 60_000),
    language: 'ES',
    messages: [
      { from: 'bot', text: 'Hola María, soy el asistente de Seguros Chicago. Vimos que tu auto puede estar pagando de más. ¿Te interesaría una cotización gratis? Responde STOP para no recibir más mensajes.', at: new Date(Date.now() - 30 * 60_000) },
      { from: 'lead', text: 'Sí me interesa, pago $189 al mes con GEICO', at: new Date(Date.now() - 18 * 60_000) },
      { from: 'bot', text: '¡Genial! ¿En qué horario te llamaría mejor un agente? Tenemos disponibilidad mañana entre 10am-7pm.', at: new Date(Date.now() - 16 * 60_000) },
      { from: 'lead', text: 'Sí, llámeme mañana después de las 5pm', at: new Date(Date.now() - 3 * 60_000) },
    ],
  },
  {
    id: 'T2',
    leadName: 'Michael Johnson',
    channel: 'SMS',
    preview: 'How much would I save bundling home + auto?',
    unread: 1,
    at: new Date(Date.now() - 12 * 60_000),
    language: 'EN',
    messages: [
      { from: 'bot', text: 'Hi Michael, this is Caller Insurance AI. We noticed your auto policy is up for renewal soon. Want a free quote? Reply STOP to opt out.', at: new Date(Date.now() - 60 * 60_000) },
      { from: 'lead', text: 'How much would I save bundling home + auto?', at: new Date(Date.now() - 12 * 60_000) },
    ],
  },
  {
    id: 'T3',
    leadName: 'Carlos Martínez',
    channel: 'Email',
    preview: 'Attaching the declaration page of my current policy...',
    unread: 0,
    at: new Date(Date.now() - 90 * 60_000),
    language: 'ES',
    messages: [
      { from: 'bot', text: 'Hola Carlos, te enviamos una propuesta para tu seguro de casa.', at: new Date(Date.now() - 180 * 60_000) },
      { from: 'lead', text: 'Adjunto la declaration page de mi póliza actual para que comparen.', at: new Date(Date.now() - 90 * 60_000) },
    ],
  },
  {
    id: 'T4',
    leadName: 'Sofía Gómez',
    channel: 'SMS',
    preview: 'STOP',
    unread: 0,
    at: new Date(Date.now() - 240 * 60_000),
    language: 'ES',
    messages: [
      { from: 'bot', text: 'Hola Sofía, tu cotización está lista. ¿Cuándo te llamamos?', at: new Date(Date.now() - 280 * 60_000) },
      { from: 'lead', text: 'STOP', at: new Date(Date.now() - 240 * 60_000) },
    ],
  },
];

export interface Appointment {
  id: string;
  leadName: string;
  product: Product;
  agent: string;
  start: Date;
  duration: number;
  status: 'Confirmed' | 'Tentative' | 'Cancelled';
  language: Language;
}

export const APPOINTMENTS: Appointment[] = Array.from({ length: 12 }, (_, i) => {
  const lead = LEADS[i];
  const dayOffset = i % 5;
  const hour = 9 + (i % 8);
  const start = new Date();
  start.setDate(start.getDate() + dayOffset);
  start.setHours(hour, [0, 15, 30, 45][i % 4], 0, 0);
  return {
    id: `APT-${i}`,
    leadName: lead.name,
    product: lead.product,
    agent: ['Roberto Vega', 'Jennifer Park', 'Andrés Solís'][i % 3],
    start,
    duration: 30,
    status: i % 7 === 0 ? 'Tentative' : i % 11 === 0 ? 'Cancelled' : 'Confirmed',
    language: lead.language,
  };
});

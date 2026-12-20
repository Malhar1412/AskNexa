import { WorkspaceState } from '../types';

export const AUTH_ILLUSTRATION_PATH =
  '/src/assets/images/auth_product_illustration_1797764436469.jpg';

export const DEFAULT_WORKSPACE_STATE: WorkspaceState = {
  account: {
    fullName: 'Alex Rivera',
    email: 'alex@northstarlogistics.com',
    verified: true,
    signedIn: false,
  },
  company: {
    name: 'Northstar Logistics',
    websiteUrl: 'https://northstarlogistics.com',
    industry: 'Supply Chain & Logistics',
    size: '51–250 employees',
    description:
      'Northstar Logistics provides cold-chain freight tracking, customs clearance, and warehouse fulfillment for mid-market manufacturers across North America.',
    logoFileName: 'northstar-mark.svg',
    logoDataUrl: null,
  },
  bot: {
    name: 'Northstar Support',
    description:
      'Helps Northstar Logistics customers track freight shipments, check customs timelines, and review SLA policies.',
    language: 'English (US)',
    purpose: 'Customer support',
    personality: 'Professional',
    fallbackMessage:
      "I couldn't find confirmed details on that in our documentation. Please email support@northstarlogistics.com and our team will assist you.",
    showCitations: true,
    collectFeedback: true,
    autoSync: true,
    isLive: true,
    isPaused: false,
  },
  appearance: {
    brandColorHex: '#4648D4',
    brandColorKey: 'indigo',
    launcherIcon: 'chat',
    welcomeMessage: 'Hi! Ask us about freight tracking, SLAs, or returns.',
    placeholder: 'Type your question...',
    suggestedQuestions: 'Track a shipment, Enterprise SLA, Return policy',
    placement: 'right',
    theme: 'light',
  },
  documents: [
    {
      id: 'doc-1',
      name: 'Return_and_Warranty_Policy_2026.pdf',
      type: 'PDF',
      size: '2.4 MB',
      progress: 100,
      status: 'Ready',
      uploadedAt: '2026-12-18',
      content: `Section 1 (Page 2): Standard returns are accepted within 30 days of delivery.
Section 2 (Page 3): Damaged freight claims must be submitted within 5 business days of delivery with photos of the signed Bill of Lading and pallet condition.
Section 3 (Page 4): After 30 days, hardware defects remain covered under the 12-month warranty replacement program. Refunds are issued within 7 business days after inspection.`,
    },
    {
      id: 'doc-2',
      name: 'Enterprise_SLA_Guide.docx',
      type: 'DOCX',
      size: '1.1 MB',
      progress: 100,
      status: 'Ready',
      uploadedAt: '2026-12-19',
      content: `Section 2.1: Enterprise accounts include a 15-minute initial response SLA for critical incidents, available 24/7 via dedicated support channels and live monitoring.
Section 2.2: High-priority cold-chain temperature alerts receive a 30-minute dispatch response. Standard inquiries are answered within 4 business hours.
Section 3.1: Real-time GPS and thermal telemetry tracking updates every 5 minutes across all North American LTL and FTL lanes.`,
    },
    {
      id: 'doc-3',
      name: 'Shipping_Rates_and_Operations_FAQ.txt',
      type: 'TXT',
      size: '640 KB',
      progress: 100,
      status: 'Ready',
      uploadedAt: '2026-12-19',
      content: `Page 4 (Shipping Rates): For 4 standard LTL pallets to our Chicago Midwest hub, standard 2-day transit starts at $420 total, including liftgate delivery. Volume discounts apply for weekly recurring lanes.
Line 18 (Dock Hours): Our regional cross-dock facilities operate Saturdays from 7:00 AM to 1:00 PM local time for scheduled appointments. Monday through Friday hours are 6:00 AM to 8:00 PM.
Line 24 (Customs): North American cross-border customs clearance typically completes within 4–8 hours when commercial invoices and HS codes are pre-filed.`,
    },
    {
      id: 'doc-4',
      name: 'Legacy_Scan_2019.pdf',
      type: 'PDF',
      size: '14.2 MB',
      progress: 100,
      status: 'Failed',
      uploadedAt: '2026-12-15',
      content: '',
    },
  ],
  authorizedDomains: ['northstarlogistics.com', 'portal.northstarlogistics.com'],
  team: [
    {
      id: 'mem-1',
      name: 'Alex Rivera',
      email: 'alex@northstarlogistics.com',
      role: 'Owner',
      status: 'Active',
    },
    {
      id: 'mem-2',
      name: 'Priya Nair',
      email: 'priya@northstarlogistics.com',
      role: 'Editor',
      status: 'Active',
    },
    {
      id: 'mem-3',
      name: 'Samir Patel',
      email: 'samir@northstarlogistics.com',
      role: 'Viewer',
      status: 'Invited',
    },
  ],
  conversations: [
    {
      id: 'c-1',
      name: 'Maya Lin',
      pageUrl: 'northstarlogistics.com/pricing',
      timeAgo: '4m ago',
      status: 'resolved',
      badgeText: 'Resolved with citation',
      question: 'Freight quote for 4 pallets to Chicago?',
      answer:
        'For 4 standard LTL pallets to our Chicago Midwest hub, standard 2-day transit starts at $420 total, including liftgate delivery. Volume discounts apply for weekly recurring lanes.',
      source: 'Shipping_Rates_and_Operations_FAQ.txt · Page 4',
      feedback: 'Helpful',
    },
    {
      id: 'c-2',
      name: 'David Kowalski',
      pageUrl: 'northstarlogistics.com/support',
      timeAgo: '19m ago',
      status: 'resolved',
      badgeText: 'Resolved with citation',
      question: 'How long do I have to file a damaged pallet claim?',
      answer:
        'Damaged freight claims must be submitted within 5 business days of delivery with photos of the signed Bill of Lading and pallet condition.',
      source: 'Return_and_Warranty_Policy_2026.pdf · Section 2',
      feedback: 'Helpful',
    },
    {
      id: 'c-3',
      name: 'Elena Rostova',
      pageUrl: 'northstarlogistics.com/europe',
      timeAgo: '42m ago',
      status: 'review',
      badgeText: 'Needs Knowledge',
      question: 'Do you offer bonded cold-chain storage in Rotterdam?',
      answer:
        "I couldn't find confirmed details on Rotterdam bonded cold-chain storage in our current knowledge base. Please contact our EU operations desk or check back shortly.",
      source: 'No matching source found',
      feedback: 'Flagged for review',
    },
    {
      id: 'c-4',
      name: 'Marcus Vance',
      pageUrl: 'northstarlogistics.com/locations',
      timeAgo: '1h ago',
      status: 'resolved',
      badgeText: 'Resolved with citation',
      question: 'What are your Saturday warehouse dock hours?',
      answer:
        'Our regional cross-dock facilities operate Saturdays from 7:00 AM to 1:00 PM local time for scheduled appointments.',
      source: 'Shipping_Rates_and_Operations_FAQ.txt · Line 18',
      feedback: 'Helpful',
    },
  ],
  testMessages: [
    {
      id: 'tm-1',
      role: 'assistant',
      text: 'Standard returns are accepted within 30 days of delivery. For enterprise hardware, defects remain covered under the 12-month warranty replacement program.',
      source: 'Return_and_Warranty_Policy_2026.pdf · Page 4',
      foundInKnowledge: true,
      feedback: null,
      timestamp: 'Just now',
    },
  ],
};

export const BRAND_COLOR_OPTIONS = [
  { key: 'indigo' as const, label: 'Indigo', hex: '#4648D4', bgClass: 'bg-light-primary', ringClass: 'ring-light-primary' },
  { key: 'violet' as const, label: 'Violet', hex: '#8B5CF6', bgClass: 'bg-brand-violet', ringClass: 'ring-brand-violet' },
  { key: 'navy' as const, label: 'Navy', hex: '#0F172A', bgClass: 'bg-light-inverse-surface', ringClass: 'ring-light-inverse-surface' },
  { key: 'green' as const, label: 'Green', hex: '#15803D', bgClass: 'bg-success', ringClass: 'ring-success' },
];

export const VOLUME_DATA_7D = [
  { label: 'Mon', totalPct: 62, resolvedPct: 88, total: 194, resolved: 171 },
  { label: 'Tue', totalPct: 76, resolvedPct: 91, total: 228, resolved: 207 },
  { label: 'Wed', totalPct: 85, resolvedPct: 89, total: 251, resolved: 223 },
  { label: 'Thu', totalPct: 94, resolvedPct: 92, total: 279, resolved: 257 },
  { label: 'Fri', totalPct: 80, resolvedPct: 87, total: 236, resolved: 205 },
  { label: 'Sat', totalPct: 46, resolvedPct: 85, total: 138, resolved: 117 },
  { label: 'Sun', totalPct: 54, resolvedPct: 90, total: 156, resolved: 140 },
];

export const VOLUME_DATA_30D = [
  { label: 'Wk 1', totalPct: 68, resolvedPct: 89, total: 1340, resolved: 1193 },
  { label: 'Wk 2', totalPct: 78, resolvedPct: 90, total: 1520, resolved: 1368 },
  { label: 'Wk 3', totalPct: 86, resolvedPct: 91, total: 1685, resolved: 1533 },
  { label: 'Wk 4', totalPct: 92, resolvedPct: 93, total: 1695, resolved: 1576 },
  { label: 'Mon', totalPct: 70, resolvedPct: 89, total: 221, resolved: 197 },
  { label: 'Tue', totalPct: 81, resolvedPct: 92, total: 264, resolved: 243 },
  { label: 'Wed', totalPct: 89, resolvedPct: 91, total: 288, resolved: 262 },
];

export const TOP_TOPICS_7D = [
  { title: 'Shipping & Freight Rates', queries: '542 queries', width: '78%', colorClass: 'bg-light-primary', source: 'Shipping_Rates_and_Operations_FAQ.txt' },
  { title: 'Returns & Damage Claims', queries: '384 queries', width: '56%', colorClass: 'bg-brand-violet', source: 'Return_and_Warranty_Policy_2026.pdf' },
  { title: 'Customs & Compliance', queries: '291 queries', width: '42%', colorClass: 'bg-light-primary', source: 'Enterprise_SLA_Guide.docx' },
  { title: 'Warehouse Pickup Hours', queries: '168 queries', width: '26%', colorClass: 'bg-success', source: 'Shipping_Rates_and_Operations_FAQ.txt' },
];

export const TOP_TOPICS_30D = [
  { title: 'Shipping & Freight Rates', queries: '2,284 queries', width: '86%', colorClass: 'bg-light-primary', source: 'Shipping_Rates_and_Operations_FAQ.txt' },
  { title: 'Returns & Damage Claims', queries: '1,610 queries', width: '64%', colorClass: 'bg-brand-violet', source: 'Return_and_Warranty_Policy_2026.pdf' },
  { title: 'Customs & Compliance', queries: '1,192 queries', width: '48%', colorClass: 'bg-light-primary', source: 'Enterprise_SLA_Guide.docx' },
  { title: 'Warehouse Pickup Hours', queries: '748 queries', width: '32%', colorClass: 'bg-success', source: 'Shipping_Rates_and_Operations_FAQ.txt' },
];

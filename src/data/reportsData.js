// Fictional demo data copied from the approved design (pages 37, 39 and 40). Not from a real database.

// Illustrative totals shown on the Reports overview
export const reportSummary = { generated: 24, inventoryTrends: 6, activeInsights: 3, coverage: '92%' }

// detailPath is null when the design has no detail screen for that report
export const reports = [
  { id: 'rep-1', name: 'Inventory & Expiry Overview', category: 'Inventory', period: '01 Nov 2026 – 30 Nov 2026', source: '3 facilities', sourceNote: 'Sample records only', status: 'Ready', statusTone: 'success', detailPath: '/admin/reports/inventory-expiry' },
  { id: 'rep-2', name: 'Blood Request Fulfillment', category: 'Requests', period: '01 Nov 2026 – 30 Nov 2026', source: '18 sample requests', sourceNote: 'Illustrative workflow data', status: 'Ready', statusTone: 'success', detailPath: null },
  { id: 'rep-3', name: 'Inter-Facility Transfer Summary', category: 'Transfers', period: '01 Nov 2026 – 30 Nov 2026', source: '18 sample transfers', sourceNote: 'Illustrative movement data', status: 'Ready', statusTone: 'success', detailPath: null },
  { id: 'rep-4', name: 'AI Stock Risk Signals', category: 'AI Insights', period: 'Snapshot · 02 Dec 2026', source: 'Illustrative values shown in detail: 24 O+ RBC vs demo threshold 25 · sample only, not clinically validated', sourceNote: '', status: 'Illustrative', statusTone: 'warning', detailPath: '/admin/reports/ai-stock-risk' },
]

export const REPORT_CATEGORIES = ['Inventory', 'Requests', 'Transfers', 'AI Insights']
export const REPORTING_PERIODS = ['November 2026']

export const inventoryExpiryReport = {
  stats: [
    { label: 'Total Units', value: 51, detail: 'Across 3 demo facilities' },
    { label: 'Near Expiry', value: 1, detail: 'Illustrative threshold' },
    { label: 'Critical Shortage', value: 0, detail: 'Demo stock snapshot' },
    { label: 'Facilities Reporting', value: 3, detail: 'Sample reporting sources' },
  ],
  // Illustrative shape only; the design shows no numeric axis or values for this chart
  trend: [28, 40, 35, 60, 52, 72, 64, 85],
  trendLabels: ['01 Nov', '15 Nov', '30 Nov'],
  components: [
    { label: 'Red blood cells', value: 27 },
    { label: 'Platelets', value: 8 },
    { label: 'Plasma', value: 16 },
  ],
  methodology: 'Demo snapshot · 02 Dec 2026 · Sample values only. Component totals: Red blood cells 27 (O+ 24 + A− 3), Platelets 8 (O+), Plasma 16 (A−). Unit-level production records must include unique unit/batch ID, collection and expiry timestamps, storage requirements, screening and hold/release state, facility source and custody events. Compatibility and release remain clinician-authorized.',
}

export const aiInsight = {
  title: 'AI Stock Risk Signal',
  stats: [
    { label: 'Signal Status', value: 'Review', detail: 'Requires facility verification' },
    { label: 'Confidence', value: 'N/A', detail: 'No validated confidence score' },
    { label: 'Affected Facilities', value: 1, detail: 'One facility with a verified demo threshold breach' },
    { label: 'Analysis Window', value: '24h', detail: 'Demo snapshot window' },
  ],
  summary: 'Illustrative low-stock signal: 24 O+ Red Blood Cell units at Nile Blood Bank versus a demo minimum threshold of 25.',
  badge: 'Illustrative rule-based demo signal',
  badgeNote: 'Not an AI-validated probability or clinical confidence score.',
  evidence: [
    'Nile Blood Bank: 24 O+ Red Blood Cell units recorded (illustrative demo)',
    'Demo minimum threshold: 25 units · Low Stock',
    'A− Red Blood Cells: 3 units recorded; threshold not set, so no low-stock classification',
  ],
  evidenceSource: 'Source: Inventory snapshot · 02 Dec 2026 · INV-0082',
  limitations: [
    'Based on illustrative prototype records and configurable demo thresholds.',
    'Data may be incomplete or outdated. This signal does not assess patient eligibility or compatibility and must not trigger clinical release, transfusion, approval, or dispatch decisions. Qualified healthcare professionals retain all clinical decisions.',
  ],
  meta: ['Signal ID: AI-INS-0003', 'Generated: 02 Dec 2026, 10:42 AM', 'Rule set: Prototype v0.1'],
  followUp: 'Admin follow-up: verify inventory freshness and notify the responsible facility team; do not approve or dispatch units here.',
}
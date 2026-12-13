// Fictional demo data copied from the approved design (pages 38 and 46). Not from a real database.

// The design shows these totals but only 4 alert rows, so the totals are stored, not derived.
export const alertSummary = {
  total: 24, critical: 3, unacknowledged: 8, resolvedToday: 13,
  severity: { critical: 3, warning: 8, info: 13 },
  response: { unacknowledged: 8, acknowledged: 3, resolved: 13 },
}

// severity is null when the design does not show it for that row; it is never guessed
export const alerts = [
  { id: 'alt-0082', title: 'Low stock threshold reached', category: 'Inventory', facility: 'Nile Blood Bank', record: 'BF-INV-0082 · 10:42 AM', severity: 'Warning', status: 'Unacknowledged', statusTone: 'danger' },
  { id: 'alt-2', title: 'Transfer delivery delayed', category: 'Transfer', facility: 'Nile Blood Bank', record: 'BF-TR-0180 · 10:18 AM', severity: null, status: 'Delayed', statusTone: 'warning' },
  { id: 'alt-3', title: 'Near-expiry stock detected', category: 'Inventory', facility: 'Al-Shifa Medical Center', record: 'BF-INV-0076 · 09:56 AM', severity: null, status: 'Unacknowledged', statusTone: 'warning' },
  { id: 'alt-4', title: 'New organization awaiting verification', category: 'Organization', facility: 'Riverside Blood Bank', record: 'ORG-0041 · 09:22 AM', severity: null, status: 'Needs review', statusTone: 'info' },
]

export const ALERT_TYPES = ['Inventory', 'Transfer', 'Organization']
export const ALERT_SEVERITIES = ['Critical', 'Warning', 'Info']

// Only ALT-0082 has full details in the design
export const alertDetails = {
  'alt-0082': {
    code: 'ALT-0082',
    severity: 'WARNING',
    category: 'INVENTORY',
    headline: 'Low stock threshold reached · Nile Blood Bank · O+ Red Blood Cells',
    detected: 'Detected 02 Dec 2026 · 10:42 AM · Source record BF-INV-0082',
    evidence: [
      ['Facility', 'Nile Blood Bank'],
      ['Component', 'Red Blood Cells'],
      ['Blood group', 'O+'],
      ['Available units', '24 units'],
      ['Demo threshold', '25 units'],
      ['Difference', '1 unit below threshold'],
    ],
    team: 'Nile Blood Bank inventory team',
    lockNote: 'Resolution is locked until the alert is acknowledged, a follow-up owner is assigned, the source inventory is verified, and supporting evidence is recorded. Reopen or escalation requires a new audit event.',
    oversight: 'System Admin tracks and coordinates follow-up only.',
    timeline: [
      '10:42 · Alert generated from illustrative Nile Blood Bank inventory snapshot BF-INV-0082.',
      '10:43 AM · Notification sent to System Admin and facility operations contact.',
    ],
    pending: 'Pending · Awaiting acknowledgement and source-data verification.',
    prototypeTitle: 'Prototype alert · operational follow-up only',
    prototypeText: 'Demo threshold and quantities only; not clinical policy. This alert makes no patient eligibility, compatibility, release, transfusion, or dispatch decisions. Qualified staff retain those decisions.',
  },
}
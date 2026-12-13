// Fictional demo data copied from the approved design (pages 43 and 45). Not from a real database.

// The design shows these totals but only 4 event rows, so the totals are stored, not derived.
export const auditSummary = { eventsToday: 124, failed: 2, privileged: 8, actors: 6 }

export const auditEvents = [
  { id: 'aud-00481', actor: 'System Admin · admin@bloodflow.demo', action: 'User role updated', resource: 'USR-0041 · User Management', category: 'User Management', timestamp: '02 Dec 2026 · 14:22', outcome: 'Review required', outcomeTone: 'warning' },
  { id: 'aud-2', actor: 'Blood Bank Staff · staff@bloodflow.demo', action: 'Organization reviewed', resource: 'ORG-0041 · Organizations', category: 'Organizations', timestamp: '02 Dec 2026 · 14:05', outcome: 'Success', outcomeTone: 'success' },
  { id: 'aud-3', actor: 'Hospital Staff · hospital@bloodflow.demo', action: 'Request record viewed', resource: 'BF-REQ-0248 · Blood Requests', category: 'Blood Requests', timestamp: '02 Dec 2026 · 13:58', outcome: 'Viewed', outcomeTone: 'info' },
  { id: 'aud-4', actor: 'Unknown account · demo', action: 'Sign-in attempt failed', resource: 'AUTH-0092 · Authentication', category: 'Authentication', timestamp: '02 Dec 2026 · 13:41', outcome: 'Failed', outcomeTone: 'danger' },
]

export const AUDIT_CATEGORIES = ['User Management', 'Organizations', 'Blood Requests', 'Authentication']
export const AUDIT_OUTCOMES = ['Success', 'Failed', 'Review required', 'Viewed']

// Only AUD-00481 has full details in the design
export const auditDetails = {
  'aud-00481': {
    code: 'AUD-00481',
    tags: ['REVIEW REQUIRED', 'USER MANAGEMENT · PRIVILEGED'],
    summary: 'Role assignment for USR-0041 requires verification review · Event recorded 02 Dec 2026 at 14:22:16 (UTC+02:00)',
    actor: [
      ['Account', 'admin@bloodflow.demo'],
      ['Assigned role', 'System Admin · least-privilege review'],
      ['Authentication', 'Verified session'],
      ['Session reference', 'SESS-0281 · Demo'],
    ],
    target: [
      ['Resource type', 'User account'],
      ['Resource ID', 'USR-0041'],
      ['Account role before', 'Blood Donor'],
      ['Account role after', 'Hospital Staff · pending verification review'],
    ],
    before: 'Blood Donor',
    after: 'Hospital Staff · pending verification review',
    context: [
      'Timestamp: 02 Dec 2026 · 14:22:16 · Africa/Cairo (UTC+02:00) · Demo snapshot',
      'Source: authenticated System Admin session · Session reference: SESS-0281 · Result: completed',
      'Verification evidence is not attached to this illustrative event. Do not treat the role change as authorized until identity and organization verification are completed and recorded.',
    ],
    immutableNote: 'Append-only, read-only audit record. Role assignment must remain pending until identity and organization verification evidence is recorded. System Admin may manage accounts but must not bypass verification or gain Blood Bank operational approval, preparation, release or dispatch permissions. Corrections create a new linked event; never edit or delete audit history.',
  },
}
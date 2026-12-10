// Fictional demo data copied from the approved design (pages 34 and 41). Not from a real database.

// The design shows these totals but only 4 request rows, so the totals are stored, not derived.
export const requestSummary = { total: 18, pendingReview: 5, emergency: 3, inProgress: 6 }

export const bloodRequests = [
  { id: 'BF-REQ-0248', hospital: 'Central General Hospital', bloodGroup: 'O+', component: 'Red Blood Cells', units: 4, type: 'Emergency', priority: 'Critical', status: 'Overdue · on hold', statusTone: 'warning' },
  { id: 'BF-REQ-0247', hospital: 'Al-Shifa Medical Center', bloodGroup: 'A−', component: 'Platelets', units: 2, type: 'Normal', priority: 'High', status: 'Prepared', statusTone: 'success' },
  { id: 'BF-REQ-0246', hospital: 'Central General Hospital', bloodGroup: 'B+', component: 'Plasma', units: 6, type: 'Normal', priority: 'Standard', status: 'In Transit', statusTone: 'warning' },
  { id: 'BF-REQ-0245', hospital: 'Al-Shifa Medical Center', bloodGroup: 'AB−', component: 'Red Blood Cells', units: 3, type: 'Normal', priority: 'Standard', status: 'Received', statusTone: 'success' },
]

export const REQUEST_TYPES = ['Normal', 'Emergency']
export const REQUEST_STATUSES = ['Overdue · on hold', 'Prepared', 'In Transit', 'Received']

// Only BF-REQ-0248 has full details in the design
export const requestDetails = {
  'BF-REQ-0248': {
    submitted: '02 Dec 2026 · 10:42',
    requiredBy: '02 Dec 2026 · 12:00',
    account: 'Verified Hospital Staff',
    statusTag: 'OVERDUE · ON HOLD · RECONCILIATION REQUIRED',
    lifecycle: [
      { label: 'Requested', state: 'done' },
      { label: 'Approved', state: 'done' },
      { label: 'Prepared', state: 'done' },
      { label: 'On hold · exception review', state: 'current' },
      { label: 'Received', state: 'pending' },
    ],
    source: {
      facility: 'Nile Blood Bank',
      snapshot: 'O+ Red Blood Cells · 24 units in illustrative inventory snapshot',
      warning: 'Linked transfer BF-TR-0182 has an unverified destination and no confirmed receipt. Do not treat this request as fulfilled; reconciliation is required.',
      note: 'BF-TR-0182 remains traceable but is flagged for destination and receipt reconciliation.',
    },
    activity: [
      '10:42 · Request created by a verified Hospital Staff account.',
      '10:43 · System notification sent to the responsible blood-bank team.',
    ],
    exception: 'Exception review · destination and receipt unverified.',
  },
}
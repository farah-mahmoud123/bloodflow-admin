// Fictional demo data copied from the approved design (page 47). Not from a real database.
// Only Riverside Blood Bank has full verification details in the design.
export const organizationDetails = {
  'org-4': {
    code: 'ORG-0041',
    legalName: 'Riverside Blood Bank',
    locationLong: 'Riverside District',
    primaryContact: null,
    contactPhone: null,
    submitted: '01 Dec 2026 · 11:18 AM',
    summary: 'Riverside · Submitted 01 Dec 2026 · No verified linked accounts · Contact details pending verification',
    checklist: [
      { name: 'Facility license', state: 'Submitted · Awaiting reviewer confirmation', tone: 'ok' },
      { name: 'Facility address', state: 'Evidence received · Review required', tone: 'ok' },
      { name: 'Authorized representative', state: 'Additional document required', tone: 'warn' },
    ],
    blockedNote: 'Approval remains blocked until all required evidence is verified.',
    linkedActivity: ['No linked user accounts', 'Not connected', 'No requests yet', 'AUD-00492 · Verification submitted'],
    history: [
      { date: '01 Dec 2026', text: 'Organization registration submitted by a representative (not yet verified).', flagged: false },
      { date: '02 Dec 2026', text: 'Initial document review started; representative evidence remains outstanding.', flagged: true },
    ],
  },
}
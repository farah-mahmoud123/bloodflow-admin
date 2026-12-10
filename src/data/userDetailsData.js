// Fictional demo data copied from the approved design (page 48). Not from a real database.
// Only Mariam Hassan (usr-5) has full details in the design.
export const userDetails = {
  'usr-5': {
    code: 'USR-0041',
    tag: 'PENDING VERIFICATION · ROLE NOT ACTIVE',
    lastSignIn: '02 Dec 2026, 09:14 AM',
    accountCreated: '12 Aug 2026',
    verification: 'Verification evidence not recorded',
    pendingRoleTitle: 'Pending role assignment: Hospital Staff',
    permissions: [
      { text: 'Create and track hospital blood requests', allowed: true },
      { text: 'Receive and confirm incoming transfers', allowed: true },
      { text: 'Record hospital-side consumption', allowed: true },
      { text: 'Cannot approve blood-bank requests or prepare units', allowed: false },
      { text: 'Cannot dispatch transfers or manage platform settings', allowed: false },
    ],
    activity: [
      '02 Dec · 14:22 · Role-change event flagged for verification review; not authorized for activation.',
      '02 Dec · 14:23 · Organization affiliation evidence requires review.',
      '02 Dec · 14:24 · Audit event AUD-00481 recorded as review required.',
      '09:14 AM · Successful sign-in from verified session.',
    ],
  },
}

// Short role summaries as worded on the User Details screen
export const SUPPORTED_ROLE_SUMMARIES = [
  { name: 'System Admin', text: 'Platform governance and oversight' },
  { name: 'Hospital Staff', text: 'Hospital requests and receipt' },
  { name: 'Blood Bank Staff', text: 'Inventory, approval and dispatch' },
  { name: 'Blood Donor', text: 'Donor-facing account' },
  { name: 'Blood Recipient / Requester', text: 'Recipient-facing request account' },
]
// Fictional demo data copied from the approved design (page 44). Not from a real database.
export const settingsData = {
  profile: {
    name: 'Demo Admin',
    role: 'System Administrator · BloodFlow Platform',
    email: 'admin@bloodflow.demo · Verified account',
    note: 'Profile details shown are prototype data. Production profile values must come from the authenticated account.',
    status: 'ACCOUNT ACTIVE',
    updated: 'Last updated: 02 Dec 2026',
  },
  security: [
    ['Password', 'Last changed 18 Nov 2026'],
    ['Two-factor authentication', 'Enabled · Authenticator app'],
    ['Last sign-in', '02 Dec 2026 · 09:14'],
    ['Active sessions', '2 sessions · Review sessions'],
  ],
  securityNote: 'Change Password and Manage Sessions belong in the authenticated account flow.',
  preferences: [
    ['Language', 'English · العربية'],
    ['Time zone', 'Africa / Cairo (UTC+02:00)'],
    ['Date format', 'DD MMM YYYY · HH:mm'],
    ['Theme', 'Light mode'],
    ['Notifications', 'In-app and email'],
  ],
  policy: 'Automatic sign-out after 30 minutes of inactivity · platform policy',
  policyNote: 'Sign out all sessions and account recovery require confirmation and must be audited.',
}
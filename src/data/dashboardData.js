// Fictional demo data copied from the approved design. Not from a real database.
export const dashboardSnapshot = {
  snapshotLabel: 'Historical demo snapshot · 02 Dec 2026, 14:30',
  stats: [
    { id: 'organizations', label: 'Organizations', value: 5, detail: '2 hospitals · 3 blood banks' },
    { id: 'users', label: 'Users', value: 5, detail: '3 active · 2 pending verification' },
    { id: 'units', label: 'Total units', value: 51, detail: 'Across 3 reporting facilities' },
    { id: 'requests', label: 'Total requests', value: 18, detail: '15 normal · 3 emergency' },
  ],
  inventory: [
    { id: 'o-pos-rbc', label: 'O+ RBC', value: 24 },
    { id: 'o-pos-plt', label: 'O+ PLT', value: 8 },
    { id: 'a-neg-plasma', label: 'A− Plasma', value: 16 },
    { id: 'a-neg-rbc', label: 'A− RBC', value: 3 },
  ],
  alerts: {
    total: 8,
    items: [
      { id: 'al-1', severity: 'Critical', title: 'Record information incomplete', source: 'Central General Hospital' },
      { id: 'al-2', severity: 'Critical', title: 'Request information needs review', source: 'Al-Shifa Medical Center' },
      { id: 'al-3', severity: 'Warning', title: 'Inventory information needs review', source: 'Nile Blood Bank' },
    ],
  },
  requests: {
    total: 18,
    items: [
      { id: 'BF-REQ-0248', organization: 'Central General Hospital', type: 'Emergency', overdue: true },
      { id: 'BF-REQ-0247', organization: 'Al-Shifa Medical Center', type: 'Normal', overdue: false },
      { id: 'BF-REQ-0246', organization: 'Central General Hospital', type: 'Normal', overdue: false },
    ],
  },
  activity: [
    { id: 'ac-1', title: 'Organization record updated', time: '09:40', actor: 'Demo Admin', target: 'Central General' },
    { id: 'ac-2', title: 'User record edited', time: '09:35', actor: 'Demo Admin', target: 'Nile' },
    { id: 'ac-3', title: 'Request record viewed', time: '09:20', actor: 'Demo Admin', target: 'Al-Shifa' },
  ],
}
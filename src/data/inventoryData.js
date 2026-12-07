// Fictional demo data copied from the approved design. Not from a real database.
export const inventoryRecords = [
  { id: 'inv-1', component: 'Red Blood Cells', bloodGroup: 'O+', facility: 'Nile Blood Bank', units: 24, minimum: 25, stockStatus: 'Low Stock', expiry: '18 Dec 2026' },
  { id: 'inv-2', component: 'Platelets', bloodGroup: 'O+', facility: 'Al-Shifa Medical Center', units: 8, minimum: null, stockStatus: 'Near Expiry', expiry: '05 Dec 2026' },
  { id: 'inv-3', component: 'Plasma', bloodGroup: 'A−', facility: 'Nile Blood Bank', units: 16, minimum: null, stockStatus: 'Low Stock', expiry: '21 Dec 2026' },
  { id: 'inv-4', component: 'Red Blood Cells', bloodGroup: 'A−', facility: 'Delta Regional Blood Bank', units: 3, minimum: null, stockStatus: 'Threshold not set', expiry: '12 Dec 2026' },
]

export const INVENTORY_COMPONENTS = ['Red Blood Cells', 'Platelets', 'Plasma']
export const INVENTORY_STOCK_STATUSES = ['Low Stock', 'Near Expiry', 'Threshold not set']
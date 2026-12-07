// Fictional demo data copied from the approved design. Not from a real database.
export const organizations = [
  { id: 'org-1', name: 'Central General Hospital', type: 'Hospital', location: 'Cairo · Demo', email: 'admin@cga.example', phone: '+20 100 000 0201', status: 'Active' },
  { id: 'org-2', name: 'Al-Shifa Medical Center', type: 'Hospital', location: 'Cairo · Demo', email: 'admin@alshifa.example', phone: '+20 100 000 0202', status: 'Active' },
  { id: 'org-3', name: 'Nile Blood Bank', type: 'Blood Bank', location: 'Cairo · Demo', email: 'admin@nile.example', phone: '+20 100 000 0203', status: 'Active' },
  { id: 'org-4', name: 'Riverside Blood Bank', type: 'Blood Bank', location: 'Riverside', email: null, phone: null, status: 'Pending' },
  { id: 'org-5', name: 'Delta Regional Blood Bank', type: 'Blood Bank', location: 'Cairo · Demo', email: 'admin@delta.example', phone: '+20 100 000 0204', status: 'Active' },
]

export const ORGANIZATION_TYPES = ['Hospital', 'Blood Bank']
export const ORGANIZATION_STATUSES = ['Active', 'Pending']
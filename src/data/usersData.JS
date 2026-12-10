import { ROLES } from '../utils/constants'

// Fictional demo data copied from the approved design. Not from a real database.
export const users = [
  { id: 'usr-1', name: 'Mariam Adel', role: ROLES.SYSTEM_ADMIN, organization: 'Platform-wide', email: 'mariam.adel@bloodflow.demo', phone: '+20 100 000 0101', status: 'Active' },
  { id: 'usr-2', name: 'Omar Hassan', role: ROLES.HOSPITAL_STAFF, organization: 'Central General Hospital', email: 'omar.hassan@bloodflow.demo', phone: '+20 100 000 0102', status: 'Active' },
  { id: 'usr-3', name: 'Salma Nabil', role: ROLES.BLOOD_BANK_STAFF, organization: 'Nile Blood Bank', email: 'salma.nabil@bloodflow.demo', phone: '+20 100 000 0103', status: 'Pending Verification' },
  { id: 'usr-4', name: 'Youssef Karim', role: ROLES.BLOOD_RECIPIENT, organization: null, email: 'y.karim@bloodflow.demo', phone: '+20 100 000 0104', status: 'Pending Verification' },
  { id: 'usr-5', name: 'Mariam Hassan', role: ROLES.HOSPITAL_STAFF, organization: 'Central General Hospital', email: 'hospital.staff@bloodflow.demo', phone: '+20 100 000 0041 · Demo', status: 'Pending Verification' },
]

export const USER_STATUSES = ['Active', 'Pending Verification', 'Suspended']
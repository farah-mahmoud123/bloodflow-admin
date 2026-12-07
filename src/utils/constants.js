export const ROLES = {
  SYSTEM_ADMIN: 'system_admin',
  HOSPITAL_STAFF: 'hospital_staff',
  BLOOD_BANK_STAFF: 'blood_bank_staff',
  BLOOD_DONOR: 'blood_donor',
  BLOOD_RECIPIENT: 'blood_recipient',
}

export const ROLE_DETAILS = {
  [ROLES.SYSTEM_ADMIN]: { label: 'System Admin', description: 'Platform governance and oversight' },
  [ROLES.HOSPITAL_STAFF]: { label: 'Hospital Staff', description: 'Create and track requests; receive transfers' },
  [ROLES.BLOOD_BANK_STAFF]: { label: 'Blood Bank Staff', description: 'Manage inventory; approve and prepare requests' },
  [ROLES.BLOOD_DONOR]: { label: 'Blood Donor', description: 'Donor-facing account and donation history' },
  [ROLES.BLOOD_RECIPIENT]: { label: 'Blood Recipient / Requester', description: 'Recipient-facing request and status tracking' },
}
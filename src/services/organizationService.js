import { organizations } from '../data/organizationsData'
import { organizationDetails } from '../data/organizationDetailsData'

// SIMULATED: returns demo data after a short delay.
// Replace the bodies with real API calls when the ASP.NET Core endpoints exist.
export function getOrganizations() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(organizations), 300)
  })
}

// Resolves to null when the organization does not exist
export function getOrganizationById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const base = organizations.find((org) => org.id === id)
      resolve(base ? { ...base, details: organizationDetails[id] ?? null } : null)
    }, 300)
  })
}
import { bloodRequests, requestSummary, requestDetails } from '../data/bloodRequestsData'

// SIMULATED: returns demo data after a short delay.
// Replace the bodies with real API calls when the ASP.NET Core endpoints exist.
export function getBloodRequests() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ summary: requestSummary, items: bloodRequests }), 300)
  })
}

// Resolves to null when the request does not exist
export function getBloodRequestById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const base = bloodRequests.find((request) => request.id === id)
      resolve(base ? { ...base, details: requestDetails[id] ?? null } : null)
    }, 300)
  })
}
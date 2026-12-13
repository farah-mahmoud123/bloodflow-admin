import { auditEvents, auditSummary, auditDetails } from '../data/auditData'

// SIMULATED: returns demo data after a short delay.
// Replace the bodies with real API calls when the ASP.NET Core endpoints exist.
export function getAuditEvents() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ summary: auditSummary, items: auditEvents }), 300)
  })
}

// Resolves to null when the event does not exist
export function getAuditEventById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const base = auditEvents.find((event) => event.id === id)
      resolve(base ? { ...base, details: auditDetails[id] ?? null } : null)
    }, 300)
  })
}
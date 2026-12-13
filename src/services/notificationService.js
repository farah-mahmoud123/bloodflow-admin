import { alerts, alertSummary, alertDetails } from '../data/notificationsData'

// SIMULATED: returns demo data after a short delay.
// Replace the bodies with real API calls when the ASP.NET Core endpoints exist.
export function getAlerts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ summary: alertSummary, items: alerts }), 300)
  })
}

// Resolves to null when the alert does not exist
export function getAlertById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const base = alerts.find((alert) => alert.id === id)
      resolve(base ? { ...base, details: alertDetails[id] ?? null } : null)
    }, 300)
  })
}
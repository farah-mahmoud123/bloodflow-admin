import { transfers, transferSummary, transferDetails } from '../data/transfersData'

// SIMULATED: returns demo data after a short delay.
// Replace the bodies with real API calls when the ASP.NET Core endpoints exist.
export function getTransfers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ summary: transferSummary, items: transfers }), 300)
  })
}

// Resolves to null when the transfer does not exist
export function getTransferById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const base = transfers.find((transfer) => transfer.id === id)
      resolve(base ? { ...base, details: transferDetails[id] ?? null } : null)
    }, 300)
  })
}

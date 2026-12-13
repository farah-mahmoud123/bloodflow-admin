import { inventoryRecords } from '../data/inventoryData'
import { inventoryDetails } from '../data/inventoryDetailsData'

// SIMULATED: returns demo data after a short delay.
// Replace the bodies with real API calls when the ASP.NET Core endpoints exist.
export function getInventoryRecords() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(inventoryRecords), 300)
  })
}

// Resolves to null when the record does not exist
export function getInventoryRecordById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const base = inventoryRecords.find((record) => record.id === id)
      resolve(base ? { ...base, details: inventoryDetails[id] ?? null } : null)
    }, 300)
  })
}
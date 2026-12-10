import { inventoryRecords } from '../data/inventoryData'

// SIMULATED: returns demo data after a short delay.
// Replace the body with a real API call when the ASP.NET Core endpoint exists.
export function getInventoryRecords() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(inventoryRecords), 300)
  })
}
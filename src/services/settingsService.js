import { settingsData } from '../data/settingsData'

// SIMULATED: returns demo data after a short delay.
// Replace the body with a real API call when the ASP.NET Core endpoint exists.
export function getSettings() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(settingsData), 300)
  })
}
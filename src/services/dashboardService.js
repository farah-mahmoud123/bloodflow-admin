import { dashboardSnapshot } from '../data/dashboardData'

// SIMULATED: returns demo data after a short delay.
// When the ASP.NET Core API is ready, replace the body with a real fetch call.
export function getDashboardData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(dashboardSnapshot), 400)
  })
}


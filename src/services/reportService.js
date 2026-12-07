import { reports, reportSummary, inventoryExpiryReport, aiInsight } from '../data/reportsData'

// SIMULATED: returns demo data after a short delay.
// Replace the bodies with real API calls when the ASP.NET Core endpoints exist.
function simulate(value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), 300)
  })
}

export const getReports = () => simulate({ summary: reportSummary, items: reports })
export const getInventoryExpiryReport = () => simulate(inventoryExpiryReport)
export const getAiInsight = () => simulate(aiInsight)
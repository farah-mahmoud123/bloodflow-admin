import { users } from '../data/usersData'
import { userDetails } from '../data/userDetailsData'

// SIMULATED: returns demo data after a short delay.
// Replace the bodies with real API calls when the ASP.NET Core endpoints exist.
export function getUsers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(users), 300)
  })
}

// Resolves to null when the user does not exist
export function getUserById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const base = users.find((user) => user.id === id)
      resolve(base ? { ...base, details: userDetails[id] ?? null } : null)
    }, 300)
  })
}
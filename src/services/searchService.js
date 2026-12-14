import { organizations } from '../data/organizationsData'
import { users } from '../data/usersData'
import { bloodRequests } from '../data/bloodRequestsData'
import { transfers } from '../data/transfersData'

// SIMULATED: searches the fictional demo records in memory.
// Replace with a real API call (made async) when the ASP.NET Core search endpoint exists.
export function searchRecords(term) {
  const query = term.trim().toLowerCase()
  if (!query) return []
  const has = (...values) => values.some((value) => value && value.toLowerCase().includes(query))

  return [
    ...organizations.filter((o) => has(o.name, o.email)).map((o) => ({ key: o.id, label: o.name, kind: 'Organization', to: `/admin/organizations/${o.id}` })),
    ...users.filter((u) => has(u.name, u.email)).map((u) => ({ key: u.id, label: u.name, kind: 'User', to: `/admin/users/${u.id}` })),
    ...bloodRequests.filter((r) => has(r.id, r.hospital)).map((r) => ({ key: r.id, label: `${r.id} · ${r.hospital}`, kind: 'Request', to: `/admin/blood-requests/${r.id}` })),
    ...transfers.filter((t) => has(t.id, t.origin, t.destination)).map((t) => ({ key: t.id, label: `${t.id} · ${t.origin}`, kind: 'Transfer', to: `/admin/transfers/${t.id}` })),
  ].slice(0, 6)
}
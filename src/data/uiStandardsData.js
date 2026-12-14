// Copied from the approved design (pages 51, 52 and 53). Line types: strong, hint, warn, info, ok, skeleton, circle, box, button.
export const UI_STANDARDS = {
  'shared-states': {
    breadcrumb: ['System Admin', 'UI Standards', 'Shared States'],
    title: 'Shared UI States',
    intro: 'Reusable state patterns for every System Admin module. Apply the correct state instead of showing misleading blank data.',
    rules: ['1. Loading ≠ Empty', '2. Preserve filters', '3. Explain retry', '4. Enforce RBAC', '5. Confirm from API'],
    cards: [
      { title: 'Loading', tone: 'neutral', lines: [{ t: 'hint', x: 'Use while the requested source is loading.' }, { t: 'skeleton' }, { t: 'hint', x: 'Keep the shell stable; never replace loading with zero values.' }] },
      { title: 'No results', tone: 'neutral', lines: [{ t: 'circle' }, { t: 'strong', x: 'No requests match the selected filters.' }, { t: 'hint', x: 'Clear filters or add a record if your role allows.' }, { t: 'info', x: 'Distinguish no data from no search results.' }] },
      { title: 'Unable to load data', tone: 'danger', lines: [{ t: 'strong', x: "We couldn't retrieve audit events right now." }, { t: 'hint', x: 'Filters stay. Retry or check service status.' }, { t: 'button', x: 'Retry' }, { t: 'hint', x: 'Show an error reference; never present failure as empty.' }] },
      { title: 'Access restricted', tone: 'warn', lines: [{ t: 'strong', x: "You don't have permission to view this information." }, { t: 'hint', x: 'Ask your System Admin to review access.' }, { t: 'warn', x: 'Hide data and actions the role cannot access.' }] },
      { title: 'Some data is unavailable', tone: 'warn', lines: [{ t: 'strong', x: 'Inventory source unavailable; other facilities loaded.' }, { t: 'hint', x: 'Show last update time and the unavailable source.' }, { t: 'warn', x: 'Label stale data; never merge snapshots silently.' }] },
      { title: 'Action completed', tone: 'ok', lines: [{ t: 'box', x: 'Changes saved successfully', y: 'The server confirmed the update.' }, { t: 'hint', x: 'Show updated status and audit reference.' }, { t: 'ok', x: 'Only show success after server confirmation.' }] },
    ],
  },
  'module-states': {
    breadcrumb: ['System Admin', 'UI Standards', 'Module-specific States'],
    title: 'Module-specific States',
    intro: 'Screen-level states and edge cases for every System Admin module. Keep actions safe, explain the next step, and never disguise missing data as zero.',
    rules: ['1. Loading ≠ Empty', '2. Preserve filters', '3. Show source + time', '4. Enforce RBAC', '5. Confirm from API'],
    cards: [
      { title: 'Organizations', tone: 'warn', lines: [{ t: 'hint', x: 'Empty directory · no matching search results' }, { t: 'skeleton' }, { t: 'hint', x: 'Pending verification · rejected · suspended; show reason and next step.' }] },
      { title: 'User Management', tone: 'warn', lines: [{ t: 'circle' }, { t: 'strong', x: 'No users · invite pending · invitation expired' }, { t: 'hint', x: 'Duplicate email · invalid role · organization link missing' }, { t: 'info', x: 'Suspended account · role changed · verification required; log every sensitive action.' }] },
      { title: 'Inventory Oversight', tone: 'danger', lines: [{ t: 'strong', x: 'No snapshot · no facilities reporting · no matching stock' }, { t: 'hint', x: 'Critical shortage · near expiry · low stock; show threshold and last update.' }, { t: 'button', x: 'Retry' }, { t: 'hint', x: 'Partial / stale source · source unavailable; label affected facilities and preserve last successful sync.' }] },
      { title: 'Requests', tone: 'warn', lines: [{ t: 'strong', x: 'No requests · no results · pending review · approved' }, { t: 'hint', x: 'Prepared · in transit · received · rejected · cancelled' }, { t: 'warn', x: 'Emergency type and priority are distinct; show lifecycle, reason, and role-appropriate actions.' }] },
      { title: 'Transfers', tone: 'warn', lines: [{ t: 'strong', x: 'No transfers · awaiting dispatch · in transit · received' }, { t: 'hint', x: 'Delayed · failed · cancelled · delivery exception; show expected vs actual ETA.' }, { t: 'warn', x: 'System Admin monitors and escalates; Blood Bank Staff owns preparation and dispatch.' }] },
      { title: 'Reports · Alerts · Audit · Settings', tone: 'ok', lines: [{ t: 'box', x: 'Reports: generating · ready · failed · stale.', y: 'AI: source · time window · confidence · limits; not clinical advice.' }, { t: 'hint', x: 'Alerts: unread · acknowledged · resolved · none. Audit: no events / export error.' }, { t: 'ok', x: 'Settings: unsaved · invalid · save failed · saved. Confirm sensitive changes.' }] },
    ],
  },
  'auth-states': {
    breadcrumb: ['System Admin', 'Authentication', 'Additional Account States'],
    title: 'Authentication Edge States',
    intro: 'Additional account and session states beyond the existing Login, Forgot Password, Reset Password, Session Expired, and Access Denied screens.',
    rules: ['1. No role picker', '2. Backend role', '3. Secure invitation', '4. Rate-limit', '5. Protect session'],
    cards: [
      { title: 'Pending verification', tone: 'neutral', lines: [{ t: 'hint', x: 'Email or organization evidence not verified yet.' }, { t: 'skeleton' }, { t: 'hint', x: 'Patient sign-up is optional. The hospital verifies identity before linking the account; only an authorized clinician creates a medical blood request.' }] },
      { title: 'Account suspended', tone: 'neutral', lines: [{ t: 'circle' }, { t: 'strong', x: 'Account suspended or disabled.' }, { t: 'hint', x: 'Show a support path and audit-safe reference.' }, { t: 'info', x: 'Do not permit sign-in until authorized reactivation.' }] },
      { title: 'Invitation expired / used', tone: 'danger', lines: [{ t: 'strong', x: 'Invitation link expired, revoked, or already used.' }, { t: 'hint', x: "Request a fresh secure invitation; don't reveal account existence." }, { t: 'button', x: 'Request invite' }, { t: 'hint', x: 'Keep protected screens inaccessible until a valid invitation is issued.' }] },
      { title: 'Too many attempts', tone: 'warn', lines: [{ t: 'strong', x: 'Repeated sign-in failures triggered a temporary lock.' }, { t: 'hint', x: "Show safe retry guidance; don't reveal account lookup results." }, { t: 'warn', x: 'No bypass or alternate login route; log security events.' }] },
      { title: 'Role not resolved', tone: 'warn', lines: [{ t: 'strong', x: 'Account authenticated but trusted role mapping is missing or invalid.' }, { t: 'hint', x: 'Do not show a role picker; direct to controlled support / admin review.' }, { t: 'warn', x: 'Never grant a default System Admin or Blood Bank Staff role.' }] },
      { title: 'Session expired', tone: 'ok', lines: [{ t: 'box', x: 'Your session has expired', y: 'Sign in again to continue securely.' }, { t: 'hint', x: 'Return to the intended page only after successful authentication and permission checks.' }, { t: 'ok', x: 'Clear sensitive session data; preserve no protected content in the signed-out view.' }] },
    ],
  },
}
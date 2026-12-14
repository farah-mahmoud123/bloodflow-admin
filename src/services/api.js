// Central API configuration: every service calls the backend through this file only.
const BASE_URL = import.meta.env.VITE_API_BASE_URL

let authToken = sessionStorage.getItem('bloodflow_token')

// TEMPORARY: where the token is stored will be decided once the backend auth endpoints are known
export function setAuthToken(token) {
  authToken = token
  if (token) sessionStorage.setItem('bloodflow_token', token)
  else sessionStorage.removeItem('bloodflow_token')
}

export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status // 401 = session problem, 403 = no permission, others = failure
  }
}

export async function apiRequest(path, { method = 'GET', body } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    throw new ApiError(response.status, `Request failed with status ${response.status}`)
  }
  // Some endpoints return no body (204)
  return response.status === 204 ? null : response.json()
}
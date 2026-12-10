import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getOrganizations } from '../../services/organizationService'
import { ORGANIZATION_TYPES, ORGANIZATION_STATUSES } from '../../data/organizationsData'
import './Organizations.css'

function Organizations() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const load = () => {
    setStatus('loading')
    getOrganizations()
      .then((data) => {
        setItems(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error')) // filters stay as they are
  }

  useEffect(load, [])

  const hospitals = items.filter((org) => org.type === 'Hospital').length
  const bloodBanks = items.filter((org) => org.type === 'Blood Bank').length
  const pending = items.filter((org) => org.status === 'Pending').length

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return items.filter((org) => {
      const matchesText =
        !term || [org.name, org.location, org.email].some((value) => value && value.toLowerCase().includes(term))
      return matchesText && (!typeFilter || org.type === typeFilter) && (!statusFilter || org.status === statusFilter)
    })
  }, [items, search, typeFilter, statusFilter])

  const clearFilters = () => {
    setSearch('')
    setTypeFilter('')
    setStatusFilter('')
  }

  return (
    <main className="orgs">
      <PageHeader breadcrumb={['System Admin', 'Organizations']} title="Organizations">
        <button type="button" className="btn btn--primary" onClick={() => navigate('/admin/organizations/new')}>
          + Add Organization
        </button>
      </PageHeader>
      <p className="orgs__intro">Manage hospital and blood bank records, contacts, and verification status.</p>

      {status === 'loading' && <p role="status">Loading organizations…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Organizations could not be loaded. Your search and filters were kept.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="orgs__stats">
            <StatCard label="Total Organizations" value={items.length} detail={`${hospitals} hospitals · ${bloodBanks} blood banks`} />
            <StatCard label="Hospitals" value={hospitals} detail="Registered hospitals" />
            <StatCard label="Blood Banks" value={bloodBanks} detail="Registered blood banks" />
            <StatCard label="Pending Verification" value={pending} detail="Awaiting review" />
          </section>

          <section className="orgs__filters">
            <label>
              Search
              <input type="search" placeholder="Search organizations..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <label>
              Organization Type
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                <option value="">All types</option>
                {ORGANIZATION_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </label>
            <label>
              Status
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="">All statuses</option>
                {ORGANIZATION_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          </section>

          <section className="panel">
            <div className="panel__title-row">
              <h2>All organizations</h2>
              <span className="panel__hint">Demo data · {filtered.length} organizations</span>
            </div>

            {filtered.length === 0 ? (
              <div className="orgs__empty">
                <p>No organizations match your search or filters.</p>
                <button type="button" className="btn btn--secondary" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="table orgs__table">
                  <thead>
                    <tr>
                      <th>Organization Name</th><th>Type</th><th>Location</th><th>Contact</th><th>Status</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((org) => (
                      <tr key={org.id}>
                        <td><strong>{org.name}</strong></td>
                        <td>{org.type}</td>
                        <td>{org.location}</td>
                        <td>
                          {/* Missing data is shown as not provided, never as an empty value */}
                          {org.email ?? 'Contact details not verified'}
                          <br />
                          {org.phone ?? 'Phone not provided'}
                        </td>
                        <td>
                          <StatusBadge tone={org.status === 'Active' ? 'success' : 'warning'}>{org.status}</StatusBadge>
                        </td>
                        <td><Link to={`/admin/organizations/${org.id}`}>View details</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  )
}

export default Organizations
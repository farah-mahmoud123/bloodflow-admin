import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getBloodRequests } from '../../services/requestService'
import { REQUEST_TYPES, REQUEST_STATUSES } from '../../data/bloodRequestsData'
import './BloodRequests.css'

const PAGE_SIZE = 4
const priorityTone = { Critical: 'danger', High: 'warning', Standard: 'neutral' }

function BloodRequests() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [exportMessage, setExportMessage] = useState('')

  const load = () => {
    setStatus('loading')
    getBloodRequests()
      .then((result) => {
        setData(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error')) // filters stay as they are
  }

  useEffect(load, [])

  const items = data?.items ?? []
  const summary = data?.summary
  const filtersActive = Boolean(search.trim() || typeFilter || statusFilter)

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return items.filter((request) => {
      const matchesText =
        !term || [request.id, request.hospital, request.bloodGroup].some((v) => v.toLowerCase().includes(term))
      return matchesText && (!typeFilter || request.type === typeFilter) && (!statusFilter || request.status === statusFilter)
    })
  }, [items, search, typeFilter, statusFilter])

  const totalPages = summary ? Math.ceil(summary.total / PAGE_SIZE) : 1
  // Only the first page has records in the demo; other pages are not supplied
  const rows = filtersActive || page === 1 ? filtered : []

  const changeFilter = (setter) => (event) => {
    setter(event.target.value)
    setPage(1)
  }

  const clearFilters = () => {
    setSearch('')
    setTypeFilter('')
    setStatusFilter('')
    setPage(1)
  }

  return (
    <main className="reqs">
      <PageHeader breadcrumb={['System Admin', 'Blood Requests']} title="Blood Requests">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setExportMessage('Export is simulated in this demo. No file was created.')}
        >
          Export Requests
        </button>
      </PageHeader>
      <p className="reqs__intro">Monitor incoming requests, urgency, fulfillment progress, and request lifecycle across facilities.</p>
      {exportMessage && <p className="reqs__notice" role="status">{exportMessage}</p>}

      {status === 'loading' && <p role="status">Loading blood requests…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Blood requests could not be loaded. Your search and filters were kept.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="reqs__stats">
            <StatCard label="Total Requests" value={summary.total} detail="All submitted requests · Demo data" />
            <StatCard label="Pending Review" value={summary.pendingReview} detail="Awaiting blood bank decision" />
            <StatCard label="Emergency Requests" value={summary.emergency} detail="Require priority handling" />
            <StatCard label="In Progress" value={summary.inProgress} detail="Approved, prepared or in transit" />
          </section>

          <section className="reqs__filters">
            <label>
              Search
              <input type="search" placeholder="Search request ID, hospital, or blood group..." value={search} onChange={changeFilter(setSearch)} />
            </label>
            <label>
              Request Type
              <select value={typeFilter} onChange={changeFilter(setTypeFilter)}>
                <option value="">All request types</option>
                {REQUEST_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label>
              Status
              <select value={statusFilter} onChange={changeFilter(setStatusFilter)}>
                <option value="">All statuses</option>
                {REQUEST_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          </section>

          <section className="panel">
            <div className="panel__title-row">
              <h2>All blood requests</h2>
              <span className="panel__hint">Illustrative demo data · {summary.total} requests</span>
            </div>

            {filtersActive && filtered.length === 0 ? (
              <div className="reqs__empty">
                <p>No sample requests match your search or filters.</p>
                <button type="button" className="btn btn--secondary" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : rows.length === 0 ? (
              <p className="reqs__empty">Records for this page are not supplied in the demo.</p>
            ) : (
              <div className="table-scroll">
                <table className="table reqs__table">
                  <thead>
                    <tr>
                      <th>Request / Hospital</th><th>Blood Group / Component</th><th>Units</th>
                      <th>Type / Priority</th><th>Request Status</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((request) => (
                      <tr key={request.id}>
                        <td><strong>{request.id}</strong><br /><strong>{request.hospital}</strong></td>
                        <td>{request.bloodGroup} · {request.component}</td>
                        <td>{request.units} units</td>
                        <td className="reqs__badges">
                          <StatusBadge tone={request.type === 'Emergency' ? 'danger' : 'neutral'}>{request.type}</StatusBadge>
                          <StatusBadge tone={priorityTone[request.priority]}>{request.priority}</StatusBadge>
                        </td>
                        <td><StatusBadge tone={request.statusTone}>{request.status}</StatusBadge></td>
                        <td><Link to={`/admin/blood-requests/${request.id}`}>View details</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="reqs__pagination">
              <span>
                {filtersActive
                  ? `Showing ${filtered.length} sample requests matching your filters`
                  : page === 1
                    ? `Showing 1–${items.length} of ${summary.total} requests · Page 1 of ${totalPages}`
                    : `Page ${page} of ${totalPages}`}
              </span>
              {!filtersActive && (
                <div>
                  <button type="button" className="btn btn--secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
                  <button type="button" className="btn btn--secondary" disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default BloodRequests
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getAuditEvents } from '../../services/auditService'
import { AUDIT_CATEGORIES, AUDIT_OUTCOMES } from '../../data/auditData'
import './AuditLogs.css'

function AuditLogs() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [outcomeFilter, setOutcomeFilter] = useState('')

  const load = () => {
    setStatus('loading')
    getAuditEvents()
      .then((result) => {
        setData(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error')) // filters stay as they are
  }

  useEffect(load, [])

  const items = data?.items ?? []
  const summary = data?.summary

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return items.filter((event) => {
      const matchesText = !term || [event.actor, event.action, event.resource].some((v) => v.toLowerCase().includes(term))
      return matchesText && (!categoryFilter || event.category === categoryFilter) && (!outcomeFilter || event.outcome === outcomeFilter)
    })
  }, [items, search, categoryFilter, outcomeFilter])

  const clearFilters = () => {
    setSearch('')
    setCategoryFilter('')
    setOutcomeFilter('')
  }

  return (
    <main className="audit">
      <PageHeader breadcrumb={['System Admin', 'Audit Logs']} title="Audit Logs" />
      <p className="audit__intro">Review security-relevant activity, administrative changes, access events, and outcomes across BloodFlow.</p>

      {status === 'loading' && <p role="status">Loading audit events…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Audit events could not be loaded. Your search and filters were kept.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="audit__stats">
            <StatCard label="Events Today" value={summary.eventsToday} detail="Recorded in demo snapshot" />
            <StatCard label="Failed Actions" value={summary.failed} detail="Requires review" />
            <StatCard label="Privileged Actions" value={summary.privileged} detail="Sensitive operations" />
            <StatCard label="Active Actors" value={summary.actors} detail="Distinct demo accounts" />
          </section>

          <section className="audit__filters">
            <label>
              Search audit events
              <input type="search" placeholder="Search actor, event, resource ID..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <label>
              Event Category
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="">All event categories</option>
                {AUDIT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label>
              Outcome
              <select value={outcomeFilter} onChange={(e) => setOutcomeFilter(e.target.value)}>
                <option value="">All outcomes</option>
                {AUDIT_OUTCOMES.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
          </section>

          <section className="panel">
            <div className="panel__title-row">
              <h2>Recent Activity</h2>
              <span className="panel__hint">Illustrative audit data · sample events only</span>
            </div>

            {filtered.length === 0 ? (
              <div className="audit__empty">
                <p>No audit events match your search or filters.</p>
                <button type="button" className="btn btn--secondary" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="table audit__table">
                  <thead>
                    <tr>
                      <th>Event / Actor</th><th>Action</th><th>Resource</th>
                      <th>Timestamp</th><th>Outcome</th><th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((event) => (
                      <tr key={event.id}>
                        <td><strong>{event.actor}</strong></td>
                        <td>{event.action}</td>
                        <td>{event.resource}</td>
                        <td>{event.timestamp}</td>
                        <td><StatusBadge tone={event.outcomeTone}>{event.outcome}</StatusBadge></td>
                        <td><Link to={`/admin/audit-logs/${event.id}`}>View details</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="audit__pagination">
              <span>Showing 1–{filtered.length} of {filtered.length} audit events · Demo data</span>
              <div>
                <button type="button" className="btn btn--secondary" disabled>Previous</button>
                <button type="button" className="btn btn--secondary" disabled>Next</button>
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default AuditLogs
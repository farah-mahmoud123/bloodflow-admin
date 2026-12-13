import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getAlerts } from '../../services/notificationService'
import { ALERT_TYPES, ALERT_SEVERITIES } from '../../data/notificationsData'
import './Notifications.css'

function Notifications() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [severityFilter, setSeverityFilter] = useState('')
  const [notice, setNotice] = useState('')

  const load = () => {
    setStatus('loading')
    getAlerts()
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
    return items.filter((alert) => {
      const matchesText = !term || [alert.title, alert.facility, alert.record].some((v) => v.toLowerCase().includes(term))
      return matchesText && (!typeFilter || alert.category === typeFilter) && (!severityFilter || alert.severity === severityFilter)
    })
  }, [items, search, typeFilter, severityFilter])

  const clearFilters = () => {
    setSearch('')
    setTypeFilter('')
    setSeverityFilter('')
  }

  const share = (value) => (summary ? `${(value / summary.total) * 100}%` : '0%')

  return (
    <main className="alerts">
      <PageHeader breadcrumb={['System Admin', 'Notifications & Alerts']} title="Notifications & Alerts">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setNotice('Export is simulated in this demo. No file was created.')}
        >
          Export Alerts
        </button>
      </PageHeader>
      <p className="alerts__intro">Monitor critical events, operational warnings, and system updates across BloodFlow.</p>
      {notice && <p className="alerts__notice" role="status">{notice}</p>}

      {status === 'loading' && <p role="status">Loading alerts…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Alerts could not be loaded. Your search and filters were kept.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="alerts__stats">
            <StatCard label="Total Alerts" value={summary.total} detail="Demo snapshot total" dotColor="#2563eb" />
            <StatCard label="Critical Alerts" value={summary.critical} detail="Require prompt attention" dotColor="#b91c1c" />
            <StatCard label="Unacknowledged" value={summary.unacknowledged} detail="Awaiting admin review" dotColor="#b45309" />
            <StatCard label="Resolved Today" value={summary.resolvedToday} detail="Marked resolved in this demo" dotColor="#0f766e" />
          </section>

          <div className="alerts__overview">
            <section className="panel">
              <h2>Alert severity</h2>
              <p className="panel__hint">{summary.total} alerts across the current demo snapshot</p>
              <div className="alerts__severity" aria-hidden="true">
                <span style={{ width: share(summary.severity.critical), background: '#b91c1c' }} />
                <span style={{ width: share(summary.severity.warning), background: '#b45309' }} />
                <span style={{ width: share(summary.severity.info), background: '#2563eb' }} />
              </div>
              <p className="alerts__legend">
                <span style={{ color: '#b91c1c' }}>● Critical {summary.severity.critical}</span>
                <span style={{ color: '#b45309' }}>● Warning {summary.severity.warning}</span>
                <span style={{ color: '#2563eb' }}>● Info {summary.severity.info}</span>
              </p>
            </section>

            <section className="panel">
              <h2>Response overview</h2>
              <div className="alerts__response">
                <div className="alerts__tile alerts__tile--warn"><strong>{summary.response.unacknowledged}</strong><span>Unacknowledged</span></div>
                <div className="alerts__tile alerts__tile--info"><strong>{summary.response.acknowledged}</strong><span>Acknowledged</span></div>
                <div className="alerts__tile"><strong>{summary.response.resolved}</strong><span>Resolved today</span></div>
              </div>
            </section>
          </div>

          <section className="alerts__filters">
            <label>
              Search alerts
              <input type="search" placeholder="Search alert, facility, request or transfer ID..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <label>
              Alert Type
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                <option value="">All alert types</option>
                {ALERT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label>
              Severity
              <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
                <option value="">All severities</option>
                {ALERT_SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          </section>

          <section className="panel">
            <div className="panel__title-row">
              <h2>Recent Alerts</h2>
              <span className="panel__hint">Illustrative demo data · not live operational alerts</span>
            </div>

            {filtered.length === 0 ? (
              <div className="alerts__empty">
                <p>No alerts match your search or filters.</p>
                <button type="button" className="btn btn--secondary" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="table alerts__table">
                  <thead>
                    <tr>
                      <th>Alert</th><th>Category</th><th>Affected Facility</th>
                      <th>Related Record / Time</th><th>Alert Status</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((alert) => (
                      <tr key={alert.id}>
                        <td><strong>{alert.title}</strong></td>
                        <td>{alert.category}</td>
                        <td>{alert.facility}</td>
                        <td>{alert.record}</td>
                        <td><StatusBadge tone={alert.statusTone}>{alert.status}</StatusBadge></td>
                        <td><Link to={`/admin/notifications/${alert.id}`}>View details</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="alerts__pagination">
              <span>Showing {filtered.length} sample alerts · Demo data</span>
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

export default Notifications
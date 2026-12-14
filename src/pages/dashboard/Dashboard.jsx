import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Box, ClipboardList, Bell, Activity } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getDashboardData } from '../../services/dashboardService'
import './Dashboard.css'
import './DashboardStates.css'

const UNAVAILABLE = 'Source evidence unavailable'

// Small panel used by every non-normal state; tone: 'error' | 'ok' | undefined
function StatePanel({ title, message, tone, action }) {
  return (
    <section className="panel dstate">
      <h2 className={tone ? `dstate__title--${tone}` : ''}>{title}</h2>
      <p className="panel__hint">{message}</p>
      {action}
    </section>
  )
}

function SkeletonPanel({ title, message }) {
  return (
    <section className="panel dstate">
      <h2>{title}</h2>
      <p className="panel__hint">{message}</p>
      <div className="dstate__skeleton"><span /><span /><span /></div>
    </section>
  )
}

function Dashboard() {
  const navigate = useNavigate()
  // The ?state= value only simulates the design's state screens; there is no real backend yet
  const [searchParams] = useSearchParams()
  const scenario = searchParams.get('state')
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  const load = () => {
    setStatus('loading')
    getDashboardData()
      .then((result) => {
        setData(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }

  useEffect(load, [])

  const refreshButton = (
    <button type="button" className="btn btn--secondary" onClick={load}>Refresh</button>
  )
  const showSkeleton = scenario === 'loading' || status === 'loading'
  const showFailure = scenario === 'failed' || status === 'error'
  const hideInventoryButton = scenario === 'failed' || scenario === 'restricted' || status === 'error'

  const statOverride = (stat) => {
    if (scenario === 'unavailable') return { value: '—', detail: UNAVAILABLE }
    if (scenario === 'partial' && stat.id === 'units') return { value: '—', detail: 'Inventory source unavailable' }
    if (scenario === 'restricted' && (stat.id === 'units' || stat.id === 'requests')) return { value: '—', detail: 'Not permitted in this example' }
    return {}
  }

  const maxInventory = data ? Math.max(...data.inventory.map((item) => item.value)) : 1

  const renderInventory = () => {
    if (scenario === 'unavailable') return <StatePanel title="No inventory source data" message="Record counts are unknown, not zero." action={refreshButton} />
    if (scenario === 'partial') return <StatePanel title="Inventory data could not be loaded" tone="error" message="Other illustrative sources remain visible. Failure is not a zero record count." action={<button type="button" className="btn btn--secondary" onClick={load}>Retry</button>} />
    if (scenario === 'restricted') return <StatePanel title="Inventory data restricted" message="Records are withheld in this permission-state example. No stock values are disclosed." />
    return (
      <section className="panel">
        <div className="panel__title-row"><h2>Inventory by component &amp; blood group</h2><Box size={18} aria-hidden="true" /></div>
        <p className="panel__hint">Illustrative demo units · component-specific records</p>
        <div className="inventory-grid">
          {data.inventory.map((item) => (
            <div key={item.id}>
              <div className="inventory-grid__label"><span>{item.label}</span><strong>{item.value}</strong></div>
              <div className="bar"><div className="bar__fill" style={{ width: `${(item.value / maxInventory) * 100}%` }} /></div>
            </div>
          ))}
        </div>
      </section>
    )
  }

  const renderAlerts = () => {
    if (scenario === 'unavailable') return <StatePanel title="Alert source unavailable" message="This is not a confirmed no-alert result." action={refreshButton} />
    if (scenario === 'empty-alerts') return <StatePanel title="No alerts reported" tone="ok" message="The illustrative source reports zero alerts for this snapshot. Other source data remains available." />
    return (
      <section className="panel">
        <div className="panel__title-row">
          <h2><Bell size={16} aria-hidden="true" /> Source-labelled alerts</h2>
          <strong className="panel__count">{data.alerts.total}</strong>
        </div>
        <ul className="list">
          {data.alerts.items.map((alert) => (
            <li key={alert.id}>
              <StatusBadge tone={alert.severity === 'Critical' ? 'danger' : 'warning'}>{alert.severity}</StatusBadge>{' '}
              {alert.title}<br /><small>{alert.source}</small>
            </li>
          ))}
        </ul>
        <p className="panel__hint">Showing {data.alerts.items.length} of {data.alerts.total} · source-labelled demo alerts</p>
      </section>
    )
  }

  const renderRequests = () => {
    if (scenario === 'unavailable') return <StatePanel title="No request source data" message="Record values and reported times are unknown." action={refreshButton} />
    if (scenario === 'restricted') return <StatePanel title="Request data restricted" message="Alert access does not confer access to its underlying request records." />
    return (
      <section className="panel">
        <div className="panel__title-row">
          <h2><ClipboardList size={16} aria-hidden="true" /> Recent request records</h2>
          <Link to="/admin/blood-requests">View all {data.requests.total}</Link>
        </div>
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Request</th><th>Organization</th><th>Type</th></tr></thead>
            <tbody>
              {data.requests.items.map((request) => (
                <tr key={request.id}>
                  <td>{request.id}</td>
                  <td>{request.organization}</td>
                  <td className={request.type === 'Emergency' ? 'table__emergency' : ''}>{request.type}{request.overdue ? ' · Overdue' : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  const renderActivity = () => {
    if (scenario === 'unavailable') return <StatePanel title="Activity source unavailable" message="Missing source data is not proof of no activity." action={refreshButton} />
    return (
      <section className="panel">
        <div className="panel__title-row"><h2>Recent activity</h2><Activity size={16} aria-hidden="true" /></div>
        <ul className="list">
          {data.activity.map((item) => (
            <li key={item.id}>{item.title}<br /><small>{item.time} · {item.actor} · {item.target}</small></li>
          ))}
        </ul>
      </section>
    )
  }

  return (
    <main className="dashboard">
      <PageHeader breadcrumb={['System Admin', 'Dashboard']} title="Dashboard">
        {refreshButton}
        {!hideInventoryButton && (
          <button type="button" className="btn btn--primary" onClick={() => navigate('/admin/inventory')}>View inventory</button>
        )}
      </PageHeader>

      <div className="dashboard__banner">
        <span>Graduation project · Fictional demo data · No live services</span>
        <span>{data ? data.snapshotLabel : 'Snapshot time unknown'}</span>
      </div>

      {showFailure && (
        <section className="panel dstate dstate--center" role="alert">
          <h2 className="dstate__big">The overview could not be loaded</h2>
          <p className="panel__hint">
            No overview values are shown. Retry the permitted read; do not infer an empty source or successful result from this failure.
          </p>
          <button type="button" className="btn btn--secondary" onClick={() => { if (scenario) navigate('/admin/dashboard'); else load() }}>
            Retry overview
          </button>
        </section>
      )}

      {!showFailure && showSkeleton && (
        <>
          <section className="dashboard__stats">
            {['Organizations', 'Users', 'Total units', 'Total requests'].map((label) => (
              <div key={label} className="stat-card">
                <p className="stat-card__label">{label}</p>
                <div className="dstate__pill" />
                <p className="stat-card__detail">Pending authorized read</p>
              </div>
            ))}
          </section>
          <div className="dashboard__row">
            <SkeletonPanel title="Loading inventory records" message="No record values are shown until the source read is known." />
            <SkeletonPanel title="Loading source alerts" message="No alert count or quiet state is inferred." />
          </div>
          <div className="dashboard__row">
            <SkeletonPanel title="Loading request records" message="Pending authorized demo data." />
            <SkeletonPanel title="Loading recent activity" message="No events are inferred." />
          </div>
        </>
      )}

      {!showFailure && !showSkeleton && data && (
        <>
          <section className="dashboard__stats">
            {data.stats.map((stat) => (
              <StatCard key={stat.id} label={stat.label} value={stat.value} detail={stat.detail} {...statOverride(stat)} />
            ))}
          </section>
          <div className="dashboard__row">{renderInventory()}{renderAlerts()}</div>
          <div className="dashboard__row">{renderRequests()}{renderActivity()}</div>
        </>
      )}
    </main>
  )
}

export default Dashboard
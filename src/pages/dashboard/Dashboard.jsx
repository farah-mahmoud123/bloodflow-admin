import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getDashboardData } from '../../services/dashboardService'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  useEffect(() => {
    let active = true
    getDashboardData()
      .then((result) => {
        if (active) {
          setData(result)
          setStatus('ready')
        }
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [])

  const handleRefresh = async () => {
    setStatus('loading')
    try {
      setData(await getDashboardData())
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  const maxInventory = data ? Math.max(...data.inventory.map((item) => item.value)) : 1

  return (
    <main className="dashboard">
      <PageHeader breadcrumb={['System Admin', 'Dashboard']} title="Dashboard">
        <button type="button" className="btn btn--secondary" onClick={handleRefresh} disabled={status === 'loading'}>
          Refresh
        </button>
        <button type="button" className="btn btn--primary" onClick={() => navigate('/admin/inventory')}>
          View inventory
        </button>
      </PageHeader>

      <div className="dashboard__banner">
        <span>Graduation project · Fictional demo data · No live services</span>
        {data && <span>{data.snapshotLabel}</span>}
      </div>

      {status === 'loading' && <p role="status">Loading dashboard data…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Dashboard data could not be loaded. Nothing has been changed.</p>
          <button type="button" className="btn btn--secondary" onClick={handleRefresh}>Try again</button>
        </div>
      )}

      {status === 'ready' && data && (
        <>
          <section className="dashboard__stats">
            {data.stats.map((stat) => (
              <StatCard key={stat.id} label={stat.label} value={stat.value} detail={stat.detail} />
            ))}
          </section>

          <div className="dashboard__row dashboard__row--top">
            <section className="panel">
              <h2>Inventory by component & blood group</h2>
              <p className="panel__hint">Illustrative demo units · component-specific records</p>
              <div className="inventory-grid">
                {data.inventory.map((item) => (
                  <div key={item.id}>
                    <div className="inventory-grid__label">
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                    <div className="bar">
                      <div className="bar__fill" style={{ width: `${(item.value / maxInventory) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel">
              <div className="panel__title-row">
                <h2>Source-labelled alerts</h2>
                <strong className="panel__count">{data.alerts.total}</strong>
              </div>
              <ul className="list">
                {data.alerts.items.map((alert) => (
                  <li key={alert.id}>
                    <StatusBadge tone={alert.severity === 'Critical' ? 'danger' : 'warning'}>{alert.severity}</StatusBadge>{' '}
                    {alert.title}
                    <br />
                    <small>{alert.source}</small>
                  </li>
                ))}
              </ul>
              <p className="panel__hint">Showing {data.alerts.items.length} of {data.alerts.total} · source-labelled demo alerts</p>
            </section>
          </div>

          <div className="dashboard__row">
            <section className="panel">
              <div className="panel__title-row">
                <h2>Recent request records</h2>
                <Link to="/admin/blood-requests">View all {data.requests.total}</Link>
              </div>
              <div className="table-scroll">
                <table className="table">
                  <thead>
                    <tr><th>Request</th><th>Organization</th><th>Type</th></tr>
                  </thead>
                  <tbody>
                    {data.requests.items.map((request) => (
                      <tr key={request.id}>
                        <td>{request.id}</td>
                        <td>{request.organization}</td>
                        <td className={request.type === 'Emergency' ? 'table__emergency' : ''}>
                          {request.type}{request.overdue ? ' · Overdue' : ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="panel">
              <h2>Recent activity</h2>
              <ul className="list">
                {data.activity.map((item) => (
                  <li key={item.id}>
                    {item.title}
                    <br />
                    <small>{item.time} · {item.actor} · {item.target}</small>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </main>
  )
}

export default Dashboard
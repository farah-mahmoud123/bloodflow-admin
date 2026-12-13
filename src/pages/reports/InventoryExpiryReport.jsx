import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import { getInventoryExpiryReport } from '../../services/reportService'
import './InventoryExpiryReport.css'

const CHART_WIDTH = 400
const CHART_HEIGHT = 140

function InventoryExpiryReport() {
  const navigate = useNavigate()
  const [report, setReport] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  const load = () => {
    setStatus('loading')
    getInventoryExpiryReport()
      .then((result) => {
        setReport(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }

  useEffect(load, [])

  const maxComponent = report ? Math.max(...report.components.map((c) => c.value)) : 1

  // Turns the illustrative trend values into SVG points
  const points = report
    ? report.trend.map((value, index) => {
        const x = (index / (report.trend.length - 1)) * CHART_WIDTH
        const y = CHART_HEIGHT - (value / 100) * CHART_HEIGHT
        return `${x},${y}`
      })
    : []

  return (
    <main className="ier">
      <PageHeader breadcrumb={['System Admin', 'Reports & AI Insights', 'Inventory & Expiry Overview']} title="Inventory & Expiry Overview">
        <button type="button" className="btn btn--primary" onClick={() => navigate('/admin/reports')}>Back to Reports</button>
      </PageHeader>
      <p className="ier__intro">Inventory movement, component distribution, expiry exposure, and facility-level stock position.</p>

      {status === 'loading' && <p role="status">Loading report…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>This report could not be loaded. This is not the same as zero stock.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="ier__stats">
            {report.stats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} detail={stat.detail} />
            ))}
          </section>

          <div className="ier__grid">
            <section className="panel">
              <h2>Available units over time</h2>
              <p className="panel__hint">Illustrative monthly snapshots · 01–30 Nov 2026</p>
              <svg className="ier__chart" viewBox={`-6 -6 ${CHART_WIDTH + 12} ${CHART_HEIGHT + 12}`} role="img" aria-label="Illustrative line chart of available units over time">
                {/* Vertical axis line and the two dashed guide lines from the design */}
                <line x1="0" y1="0" x2="0" y2={CHART_HEIGHT} stroke="#e2e8f0" strokeWidth="1" />
                <line x1="0" y1="42" x2={CHART_WIDTH} y2="42" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="5 5" />
                <line x1="0" y1="78" x2={CHART_WIDTH} y2="78" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="5 5" />
                <polygon points={`0,${CHART_HEIGHT} ${points.join(' ')} ${CHART_WIDTH},${CHART_HEIGHT}`} fill="#fef2f2" />
                <polyline points={points.join(' ')} fill="none" stroke="#a80f24" strokeWidth="2" />
                {points.map((point) => {
                  const [cx, cy] = point.split(',')
                  return <circle key={point} cx={cx} cy={cy} r="3.5" fill="#a80f24" />
                })}
              </svg>
              <div className="ier__axis">
                {report.trendLabels.map((label) => <span key={label}>{label}</span>)}
              </div>
            </section>

            <section className="panel">
              <h2>Stock by blood component</h2>
              <p className="panel__hint">Component totals · 4 sample records · component-specific</p>
              <div className="ier__bars">
                {report.components.map((component) => (
                  <div key={component.label} className="ier__bar-row">
                    <span>{component.label}</span>
                    <div className="bar"><div className="bar__fill" style={{ width: `${(component.value / maxComponent) * 100}%` }} /></div>
                    <strong>{component.value}</strong>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="panel">
            <h2>Data source &amp; methodology</h2>
            <p className="panel__hint">{report.methodology}</p>
          </section>
        </>
      )}
    </main>
  )
}

export default InventoryExpiryReport
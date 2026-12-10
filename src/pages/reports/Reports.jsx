import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getReports } from '../../services/reportService'
import { REPORT_CATEGORIES, REPORTING_PERIODS } from '../../data/reportsData'
import './Reports.css'

function Reports() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [period, setPeriod] = useState(REPORTING_PERIODS[0])
  const [notice, setNotice] = useState('')

  const load = () => {
    setStatus('loading')
    getReports()
      .then((result) => {
        setData(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error')) // filters stay as they are
  }

  useEffect(load, [])

  const items = data?.items ?? []

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return items.filter((report) => {
      const matchesText = !term || [report.name, report.source].some((v) => v.toLowerCase().includes(term))
      return matchesText && (!categoryFilter || report.category === categoryFilter)
    })
  }, [items, search, categoryFilter])

  const clearFilters = () => {
    setSearch('')
    setCategoryFilter('')
  }

  return (
    <main className="rep">
      <PageHeader breadcrumb={['System Admin', 'Reports & AI Insights']} title="Reports & AI Insights">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setNotice('Generate Report is simulated in this demo. No report was created.')}
        >
          Generate Report
        </button>
      </PageHeader>
      <p className="rep__intro">Review operational performance, inventory trends, request activity, and data-backed insights across facilities.</p>
      {notice && <p className="rep__notice" role="status">{notice}</p>}

      {status === 'loading' && <p role="status">Loading reports…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Reports could not be loaded. Your search and filters were kept.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="rep__stats">
            <StatCard label="Reports Generated" value={data.summary.generated} detail="Illustrative reports this month" />
            <StatCard label="Inventory Trends" value={data.summary.inventoryTrends} detail="Stock and expiry summaries" />
            <StatCard label="Active Insights" value={data.summary.activeInsights} detail="AI-assisted signals · demo only" />
            <StatCard label="Data Coverage" value={data.summary.coverage} detail="Illustrative reporting coverage" />
          </section>

          <section className="rep__filters">
            <label>
              Find a report
              <input type="search" placeholder="Search report name or facility..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <label>
              Report Type
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="">All report types</option>
                {REPORT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label>
              Reporting Period
              <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                {REPORTING_PERIODS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </label>
          </section>

          <section className="panel">
            <div className="panel__title-row">
              <h2>Report Library</h2>
              <span className="panel__hint">Illustrative demo data · sample reports</span>
            </div>

            {filtered.length === 0 ? (
              <div className="rep__empty">
                <p>No reports match your search or filters.</p>
                <button type="button" className="btn btn--secondary" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="table rep__table">
                  <thead>
                    <tr>
                      <th>Report Name</th><th>Category</th><th>Reporting Period</th>
                      <th>Data Source</th><th>Status</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((report) => (
                      <tr key={report.id}>
                        <td><strong>{report.name}</strong></td>
                        <td>{report.category}</td>
                        <td>{report.period}</td>
                        <td>{report.source}{report.sourceNote && <><br />{report.sourceNote}</>}</td>
                        <td><StatusBadge tone={report.statusTone}>{report.status}</StatusBadge></td>
                        <td>
                          {report.detailPath
                            ? <Link to={report.detailPath}>View details</Link>
                            : <small>Details not supplied in demo</small>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="rep__pagination">
              <span>Showing 1–{filtered.length} of {filtered.length} reports · Page 1 of 1</span>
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

export default Reports
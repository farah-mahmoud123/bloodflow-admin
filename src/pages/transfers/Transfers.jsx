import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getTransfers } from '../../services/transferService'
import { UNVERIFIED_DESTINATION } from '../../data/transfersData'
import './Transfers.css'

const PAGE_SIZE = 4

function Transfers() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [originFilter, setOriginFilter] = useState('')
  const [destinationFilter, setDestinationFilter] = useState('')
  const [page, setPage] = useState(1)
  const [exportMessage, setExportMessage] = useState('')

  const load = () => {
    setStatus('loading')
    getTransfers()
      .then((result) => {
        setData(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error')) // filters stay as they are
  }

  useEffect(load, [])

  const items = data?.items ?? []
  const summary = data?.summary
  const filtersActive = Boolean(search.trim() || originFilter || destinationFilter)
  const origins = [...new Set(items.map((t) => t.origin))]
  const destinations = [...new Set(items.map((t) => t.destination).filter(Boolean))]

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return items.filter((transfer) => {
      const matchesText =
        !term ||
        [transfer.id, transfer.requestId, transfer.origin, transfer.destination ?? ''].some((v) => v.toLowerCase().includes(term))
      const matchesDestination =
        !destinationFilter ||
        (destinationFilter === UNVERIFIED_DESTINATION ? transfer.destination === null : transfer.destination === destinationFilter)
      return matchesText && (!originFilter || transfer.origin === originFilter) && matchesDestination
    })
  }, [items, search, originFilter, destinationFilter])

  const totalPages = summary ? Math.ceil(summary.total / PAGE_SIZE) : 1
  // Only the first page has records in the demo; other pages are not supplied
  const rows = filtersActive || page === 1 ? filtered : []

  const changeFilter = (setter) => (event) => {
    setter(event.target.value)
    setPage(1)
  }

  const clearFilters = () => {
    setSearch('')
    setOriginFilter('')
    setDestinationFilter('')
    setPage(1)
  }

  return (
    <main className="trs">
      <PageHeader breadcrumb={['System Admin', 'Transfers']} title="Transfers">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setExportMessage('Export is simulated in this demo. No file was created.')}
        >
          Export Transfers
        </button>
      </PageHeader>
      <p className="trs__intro">
        Monitor transfer progress and delays. This demo has no validated in-transit temperature telemetry or complete destination evidence.
      </p>
      {exportMessage && <p className="trs__notice" role="status">{exportMessage}</p>}

      {status === 'loading' && <p role="status">Loading transfers…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Transfers could not be loaded. Your search and filters were kept.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="trs__stats">
            <StatCard label="Total Transfers" value={summary.total} detail="Across all facilities" />
            <StatCard label="Awaiting Dispatch" value={summary.awaitingDispatch} detail="Prepared and awaiting release" />
            <StatCard label="In Transit" value={summary.inTransit} detail="Currently on the way" />
            <StatCard label="Delayed Transfers" value={summary.delayed} detail="Requires follow-up" />
          </section>

          <section className="trs__filters">
            <label>
              Search
              <input type="search" placeholder="Search transfer ID, request ID, or facility..." value={search} onChange={changeFilter(setSearch)} />
            </label>
            <label>
              Origin
              <select value={originFilter} onChange={changeFilter(setOriginFilter)}>
                <option value="">All origins</option>
                {origins.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
            <label>
              Destination
              <select value={destinationFilter} onChange={changeFilter(setDestinationFilter)}>
                <option value="">All destinations</option>
                {destinations.map((d) => <option key={d} value={d}>{d}</option>)}
                <option value={UNVERIFIED_DESTINATION}>Destination unverified</option>
              </select>
            </label>
          </section>

          <section className="panel">
            <div className="panel__title-row">
              <h2>All transfers</h2>
              <span className="panel__hint">Illustrative demo data · {summary.total} transfers</span>
            </div>

            {filtersActive && filtered.length === 0 ? (
              <div className="trs__empty">
                <p>No sample transfers match your search or filters.</p>
                <button type="button" className="btn btn--secondary" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : rows.length === 0 ? (
              <p className="trs__empty">Records for this page are not supplied in the demo.</p>
            ) : (
              <div className="table-scroll">
                <table className="table trs__table">
                  <thead>
                    <tr>
                      <th>Transfer / Request</th><th>From</th><th>To</th>
                      <th>Blood Units / ETA</th><th>Transfer Status</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((transfer) => (
                      <tr key={transfer.id}>
                        <td>
                          <strong>{transfer.id}</strong><br />
                          <Link to={`/admin/blood-requests/${transfer.requestId}`}>{transfer.requestId}</Link>
                        </td>
                        <td>{transfer.origin}</td>
                        {/* An unverified destination is stated, never guessed or left blank */}
                        <td>{transfer.destination ?? 'Destination unverified · confirm facility'}</td>
                        <td>{transfer.units}<br /><small>{transfer.note}</small></td>
                        <td><StatusBadge tone={transfer.statusTone}>{transfer.status}</StatusBadge></td>
                        <td><Link to={`/admin/transfers/${transfer.id}`}>View details</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="trs__pagination">
              <span>
                {filtersActive
                  ? `Showing ${filtered.length} sample transfers matching your filters`
                  : page === 1
                    ? `Showing 1–${items.length} of ${summary.total} transfers · Page 1 of ${totalPages}`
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

export default Transfers
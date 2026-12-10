import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getInventoryRecords } from '../../services/inventoryService'
import { INVENTORY_COMPONENTS, INVENTORY_STOCK_STATUSES } from '../../data/inventoryData'
import './Inventory.css'

const PAGE_SIZE = 10

function Inventory() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [componentFilter, setComponentFilter] = useState('')
  const [stockFilter, setStockFilter] = useState('')
  const [page, setPage] = useState(1)
  const [exportMessage, setExportMessage] = useState('')

  const load = () => {
    setStatus('loading')
    getInventoryRecords()
      .then((data) => {
        setItems(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error')) // filters stay as they are
  }

  useEffect(load, [])

  const totalUnits = items.reduce((sum, record) => sum + record.units, 0)
  const facilities = new Set(items.map((record) => record.facility)).size
  const nearExpiry = items.filter((record) => record.stockStatus === 'Near Expiry').length
  const criticalShortage = items.filter((record) => record.stockStatus === 'Critical Shortage').length

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return items.filter((record) => {
      const matchesText =
        !term || [record.facility, record.bloodGroup, record.component].some((v) => v.toLowerCase().includes(term))
      return (
        matchesText &&
        (!componentFilter || record.component === componentFilter) &&
        (!stockFilter || record.stockStatus === stockFilter)
      )
    })
  }, [items, search, componentFilter, stockFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * PAGE_SIZE
  const visible = filtered.slice(start, start + PAGE_SIZE)

  const clearFilters = () => {
    setSearch('')
    setComponentFilter('')
    setStockFilter('')
    setPage(1)
  }

  const changeFilter = (setter) => (event) => {
    setter(event.target.value)
    setPage(1)
  }

  return (
    <main className="inventory">
      <PageHeader breadcrumb={['System Admin', 'Inventory Oversight']} title="Inventory Oversight">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setExportMessage('Export is simulated in this demo. No file was created.')}
        >
          Export Inventory
        </button>
      </PageHeader>
      <p className="inventory__intro">
        Monitor component-level availability, expiry and stock levels. Reserved and dispatched units are excluded.
        Unit IDs and screening/release states are not supplied in this demo.
      </p>
      {exportMessage && <p className="inventory__notice" role="status">{exportMessage}</p>}

      {status === 'loading' && <p role="status">Loading inventory…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Inventory data could not be loaded. This is not the same as zero stock. Your filters were kept.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="inventory__stats">
            <StatCard label="Total Units" value={totalUnits} detail="Illustrative demo inventory across facilities" />
            <StatCard label="Facilities Reporting" value={facilities} detail={`Unique facilities represented in the ${items.length} sample records`} />
            <StatCard label="Near Expiry" value={nearExpiry} detail="Inventory records flagged near expiry" />
            <StatCard label="Critical Shortage" value={criticalShortage} detail="No verified critical threshold breach" />
          </section>

          <section className="inventory__filters">
            <label>
              Search
              <input type="search" placeholder="Search facility, blood group, or component..." value={search} onChange={changeFilter(setSearch)} />
            </label>
            <label>
              Component
              <select value={componentFilter} onChange={changeFilter(setComponentFilter)}>
                <option value="">All components</option>
                {INVENTORY_COMPONENTS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label>
              Expiry / Stock Status
              <select value={stockFilter} onChange={changeFilter(setStockFilter)}>
                <option value="">All stock statuses</option>
                {INVENTORY_STOCK_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          </section>

          <section className="panel">
            <div className="panel__title-row">
              <h2>All facilities</h2>
              <span className="panel__hint">
                Illustrative demo data · {filtered.length} records · unit IDs and screening/release states not supplied
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="inventory__empty">
                <p>No inventory records match your search or filters.</p>
                <button type="button" className="btn btn--secondary" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : (
              <>
                <div className="table-scroll">
                  <table className="table inventory__table">
                    <thead>
                      <tr>
                        <th>Blood Component</th><th>Blood Group</th><th>Facility</th>
                        <th>Available Units</th><th>Expiry / Stock Status</th><th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visible.map((record) => (
                        <tr key={record.id}>
                          <td><strong>{record.component}</strong></td>
                          <td>{record.bloodGroup}</td>
                          <td>{record.facility}</td>
                          <td>
                            {record.units} units
                            {/* A missing minimum is not shown as zero */}
                            {record.minimum !== null && ` · Min ${record.minimum}`}
                          </td>
                          <td>
                            <StatusBadge tone="warning">{record.stockStatus}</StatusBadge>
                            <br />
                            <small>Exp. {record.expiry}</small>
                          </td>
                          <td><Link to={`/admin/inventory/${record.id}`}>View details</Link></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="inventory__pagination">
                  <span>
                    Showing {start + 1}–{start + visible.length} of {filtered.length} inventory records · Page {currentPage} of {totalPages}
                  </span>
                  <div>
                    <button type="button" className="btn btn--secondary" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
                    <button type="button" className="btn btn--secondary" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>Next</button>
                  </div>
                </div>
              </>
            )}
          </section>
        </>
      )}
    </main>
  )
}

export default Inventory
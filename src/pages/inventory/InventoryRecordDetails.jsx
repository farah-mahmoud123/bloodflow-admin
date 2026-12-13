import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Bell, TrendingUp, Building2, CalendarClock } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import { getInventoryRecordById } from '../../services/inventoryService'
import './InventoryRecordDetails.css'

function SummaryCard({ label, value, detail, icon: Icon }) {
  return (
    <div className="stat-card">
      <span className="stat-card__icon" aria-hidden="true"><Icon size={20} /></span>
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">{value}</p>
      <p className="stat-card__detail">{detail}</p>
    </div>
  )
}

function InventoryRecordDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [record, setRecord] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'notfound' | 'error'

  useEffect(() => {
    let active = true
    setStatus('loading')
    getInventoryRecordById(id)
      .then((result) => {
        if (!active) return
        setRecord(result)
        setStatus(result?.details ? 'ready' : 'notfound')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [id])

  const details = record?.details

  return (
    <main className="invd">
      <PageHeader
        breadcrumb={['System Admin', 'Inventory Oversight', details ? details.recordId ?? 'Record ID not supplied' : 'Inventory Record']}
        title="Inventory Record Details"
      >
        <button type="button" className="btn btn--primary" onClick={() => navigate('/admin/inventory')}>Back to Inventory</button>
      </PageHeader>
      <p className="invd__intro">
        Review the recorded inventory snapshot, expiry date and stock threshold. Recorded units are not confirmed as tested, released or available for clinical use.
      </p>

      {status === 'loading' && <p role="status">Loading record…</p>}

      {(status === 'notfound' || status === 'error') && (
        <div className="panel" role="alert">
          <p>{status === 'notfound' ? 'This inventory record could not be found.' : 'This record could not be loaded. This is not the same as zero stock.'}</p>
          <Link to="/admin/inventory" className="btn btn--secondary">Back to inventory</Link>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="invd__stats">
            <SummaryCard label="Stock Status" value={details.stockStatus} detail={details.stockDetail} icon={Bell} />
            <SummaryCard label="Recorded Quantity" value={details.quantity} detail={details.quantityDetail} icon={TrendingUp} />
            <SummaryCard label="Source Facility" value={details.facility} detail={details.facilityDetail} icon={Building2} />
            <SummaryCard label="Expiry Date" value={details.expiry} detail={details.expiryDetail} icon={CalendarClock} />
          </section>

          <div className="invd__grid">
            <section className="panel">
              <h2>Record summary</h2>
              <p className="invd__text">{details.summary}</p>
              <p className={details.tone === 'warn' ? 'invd__warn' : 'invd__neutral'}>{details.statusLine}</p>
              <div className={`invd__meter invd__meter--${details.tone}`} aria-hidden="true" />
              <p className="panel__hint">The threshold is configurable demo data, not a clinical availability or release decision.</p>
            </section>

            <section className="panel">
              <h2>Record evidence &amp; provenance</h2>
              <ul className="invd__list">
                {details.evidence.map((line) => <li key={line}>• {line}</li>)}
              </ul>
              <p className="panel__hint">{details.source}</p>
            </section>
          </div>

          <section className="panel">
            <h2 className="invd__warn invd__heading">Medical &amp; data limitations</h2>
            <p className="panel__hint">
              This record does not confirm unit-level identity, testing, compatibility, storage conditions, clinical release,
              or availability for transfusion. It must not trigger clinical approval, preparation, or dispatch decisions.
              Qualified healthcare professionals retain all clinical decisions.
            </p>
          </section>

          <section className="panel">
            <p className="invd__meta">
              <span>Record ID: {details.recordId ?? 'Not supplied'}</span>
              <span>Snapshot: {details.snapshot}</span>
              <span>Source: Illustrative demo data</span>
            </p>
            <p className="invd__oversight">
              Admin oversight only: monitor thresholds and coordinate facility follow-up. No approval, release, preparation, or dispatch controls.
            </p>
          </section>
        </>
      )}
    </main>
  )
}

export default InventoryRecordDetails
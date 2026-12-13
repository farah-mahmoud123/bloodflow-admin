import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import ConfirmationModal from '../../components/common/ConfirmationModal'
import { getAlertById } from '../../services/notificationService'
import './AlertDetails.css'

const NOT_SUPPLIED = 'Not supplied in this demo'

function AlertDetails() {
  const { id } = useParams()
  const [alert, setAlert] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'notfound' | 'error'
  const [acknowledged, setAcknowledged] = useState(false)
  const [ownerAssigned, setOwnerAssigned] = useState(false)
  const [pendingAction, setPendingAction] = useState(null) // 'acknowledge' | 'owner'
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    setStatus('loading')
    getAlertById(id)
      .then((result) => {
        if (!active) return
        setAlert(result)
        setStatus(result ? 'ready' : 'notfound')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [id])

  const confirmAction = () => {
    if (pendingAction === 'acknowledge') setAcknowledged(true)
    if (pendingAction === 'owner') setOwnerAssigned(true)
    setNotice('Simulated only: nothing was saved and no audit event was written because there is no backend yet.')
    setPendingAction(null)
  }

  const details = alert?.details
  const responseTitle = acknowledged
    ? ownerAssigned ? 'Acknowledged · Owner assigned (simulated)' : 'Acknowledged · Owner not assigned (simulated)'
    : ownerAssigned ? 'Owner assigned (simulated) · Awaiting acknowledgement' : 'Unassigned · Awaiting acknowledgement'

  return (
    <main className="alertd">
      <PageHeader breadcrumb={['System Admin', 'Notifications & Alerts', details?.code ?? id]} title="Alert Details" />
      <p className="alertd__intro">Review alert evidence, affected inventory, response ownership, and resolution history.</p>

      {status === 'loading' && <p role="status">Loading alert…</p>}

      {(status === 'notfound' || status === 'error') && (
        <div className="panel" role="alert">
          <p>{status === 'notfound' ? 'This alert could not be found.' : 'Alert details could not be loaded.'}</p>
          <Link to="/admin/notifications" className="btn btn--secondary">Back to alerts</Link>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="panel">
            <div className="alertd__title">
              <h2>{details?.code ?? alert.title}</h2>
              {details && <span className="alertd__warn">{details.severity}</span>}
              <span className="alertd__warn">{(acknowledged ? 'Acknowledged' : alert.status).toUpperCase()}</span>
              <strong>{(details?.category ?? alert.category).toUpperCase()}</strong>
            </div>
            <p className="alertd__headline">{details?.headline ?? `${alert.title} · ${alert.facility}`}</p>
            <p className="panel__hint">{details?.detected ?? `Related record ${alert.record}`}</p>
          </section>

          <div className="alertd__grid">
            <section className="panel">
              <h2>{(details?.category ?? alert.category) === 'INVENTORY' ? 'Inventory evidence' : 'Evidence'}</h2>
              {details ? (
                <dl className="alertd__info">
                  {details.evidence.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              ) : (
                <p className="panel__hint">Evidence details are not supplied for this alert in the demo.</p>
              )}
            </section>

            <section className="panel">
              <h2>Response &amp; ownership</h2>
              {details ? (
                <>
                  <p className="alertd__warn">{responseTitle}</p>
                  <p className="alertd__small">{details.team}</p>
                  <p className="alertd__small">{acknowledged ? 'Acknowledged (simulated)' : 'Not yet acknowledged'}</p>
                  <p className="panel__hint">{details.lockNote}</p>
                  <p className="alertd__strong">{details.oversight}</p>
                </>
              ) : (
                <p className="panel__hint">Response and ownership details are not supplied for this alert in the demo.</p>
              )}
            </section>
          </div>

          <section className="panel">
            <h2>Response timeline</h2>
            {details ? (
              <>
                {details.timeline.map((line) => <p key={line} className="alertd__entry">{line}</p>)}
                <p className="alertd__warn">{details.pending}</p>
              </>
            ) : (
              <p className="panel__hint">{NOT_SUPPLIED}.</p>
            )}
          </section>

          <section className="panel">
            <h2>{details?.prototypeTitle ?? 'Prototype alert · operational follow-up only'}</h2>
            <p className="panel__hint">
              {details?.prototypeText ??
                'Demo values only; not clinical policy. This alert makes no patient eligibility, compatibility, release, transfusion, or dispatch decisions. Qualified staff retain those decisions.'}
            </p>
          </section>

          {details && (
            <section className="panel">
              <h2>Available admin follow-up · resolution gated</h2>
              <div className="alertd__actions">
                <button type="button" className="btn alertd__navy" disabled={acknowledged} onClick={() => setPendingAction('acknowledge')}>
                  Acknowledge alert
                </button>
                <button type="button" className="btn btn--secondary" disabled={ownerAssigned} onClick={() => setPendingAction('owner')}>
                  Assign follow-up owner
                </button>
                <button type="button" className="btn alertd__locked" disabled title="Source verification and evidence are not recorded in this demo">
                  Resolve locked
                </button>
              </div>
              {notice && <p className="alertd__notice" role="status">{notice}</p>}
            </section>
          )}
        </>
      )}

      {pendingAction && (
        <ConfirmationModal
          title={pendingAction === 'acknowledge' ? 'Acknowledge alert' : 'Assign follow-up owner'}
          message="This is a simulated action. Nothing will be saved and no audit event will be written."
          confirmLabel="Confirm"
          onConfirm={confirmAction}
          onCancel={() => setPendingAction(null)}
        />
      )}
    </main>
  )
}

export default AlertDetails
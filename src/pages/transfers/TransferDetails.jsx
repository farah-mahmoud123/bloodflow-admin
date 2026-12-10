import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import { getTransferById } from '../../services/transferService'
import './TransferDetails.css'

const NOT_SUPPLIED = 'Not supplied in this demo'

function TransferDetails() {
  const { id } = useParams()
  const [transfer, setTransfer] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'notfound' | 'error'

  useEffect(() => {
    let active = true
    setStatus('loading')
    getTransferById(id)
      .then((result) => {
        if (!active) return
        setTransfer(result)
        setStatus(result ? 'ready' : 'notfound')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [id])

  const details = transfer?.details
  const destinationText = transfer?.destination ?? 'Destination unverified'

  return (
    <main className="trd">
      <PageHeader breadcrumb={['System Admin', 'Transfers', id]} title="Transfer Details" />
      <p className="trd__intro">Review transfer movement, dispatch information, delivery ETA, custody events, and exceptions.</p>

      {status === 'loading' && <p role="status">Loading transfer…</p>}

      {(status === 'notfound' || status === 'error') && (
        <div className="panel" role="alert">
          <p>{status === 'notfound' ? 'This transfer could not be found.' : 'Transfer details could not be loaded.'}</p>
          <Link to="/admin/transfers" className="btn btn--secondary">Back to transfers</Link>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="panel">
            <div className="trd__title">
              <h2>{transfer.id}</h2>
              <span className="trd__warn">{details?.statusTag ?? transfer.status.toUpperCase()}</span>
              <Link to={`/admin/blood-requests/${transfer.requestId}`}>{transfer.requestId}</Link>
            </div>
            <p className="panel__hint">
              {details ? details.summary : `${transfer.origin} → ${destinationText} · ${transfer.units}`}
            </p>
            {details && (
              <ol className="trd__steps">
                {details.lifecycle.map((step) => (
                  <li key={step.label} className={`trd__step trd__step--${step.state}`}>{step.label}</li>
                ))}
              </ol>
            )}
          </section>

          <div className="trd__grid">
            <section className="panel">
              <h2>Route &amp; unit details</h2>
              <dl className="trd__info">
                <dt>Origin</dt><dd>{transfer.origin}</dd>
                <dt>Destination</dt><dd>{details?.route.destination ?? destinationText}</dd>
                <dt>Linked request</dt><dd><Link to={`/admin/blood-requests/${transfer.requestId}`}>{transfer.requestId}</Link></dd>
                <dt>Blood group</dt><dd>{details?.route.bloodGroup ?? NOT_SUPPLIED}</dd>
                <dt>Component</dt><dd>{details?.route.component ?? NOT_SUPPLIED}</dd>
                <dt>Quantity</dt><dd>{details?.route.quantity ?? transfer.units}</dd>
                <dt>Transfer type</dt><dd>{details?.route.type ?? NOT_SUPPLIED}</dd>
              </dl>
            </section>

            <section className="panel">
              <h2>Dispatch &amp; delivery</h2>
              {details ? (
                <>
                  <dl className="trd__info">
                    <dt>Prepared at</dt><dd>{details.dispatch.preparedAt}</dd>
                    <dt>Dispatched at</dt><dd>{details.dispatch.dispatchedAt}</dd>
                    <dt>Estimated arrival</dt><dd>{details.dispatch.eta}</dd>
                    <dt>Current status</dt><dd>{details.dispatch.currentStatus}</dd>
                    <dt>Dispatch reference</dt><dd>{details.dispatch.reference}</dd>
                  </dl>
                  <p className="trd__warn">{details.dispatch.warning}</p>
                </>
              ) : (
                <p className="panel__hint">
                  Dispatch and delivery details are not supplied for this transfer in the demo. {transfer.note}.
                  Receipt is not confirmed unless verified evidence exists.
                </p>
              )}
            </section>
          </div>

          <section className="panel">
            <h2>Chain of custody &amp; event history</h2>
            {details ? (
              details.events.map((event) => (
                <p key={event.text} className={`trd__entry ${event.flagged ? 'trd__ok' : ''}`}>{event.text}</p>
              ))
            ) : (
              <p className="panel__hint">Custody events are not supplied for this transfer in the demo.</p>
            )}
          </section>

          <section className="panel">
            <h2>Exceptions &amp; oversight</h2>
            <p className="panel__hint">
              {details
                ? details.exceptions
                : 'System Admin monitors and audits; authorized facility staff retain dispatch and receipt actions.'}
            </p>
          </section>
        </>
      )}
    </main>
  )
}

export default TransferDetails
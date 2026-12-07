import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import { getBloodRequestById } from '../../services/requestService'
import './RequestDetails.css'

const NOT_SUPPLIED = 'Not supplied in this demo'

function RequestDetails() {
  const { id } = useParams()
  const [request, setRequest] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'notfound' | 'error'

  useEffect(() => {
    let active = true
    setStatus('loading')
    getBloodRequestById(id)
      .then((result) => {
        if (!active) return
        setRequest(result)
        setStatus(result ? 'ready' : 'notfound')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [id])

  const details = request?.details

  return (
    <main className="reqd">
      <PageHeader breadcrumb={['System Admin', 'Blood Requests', id]} title="Request Details" />
      <p className="reqd__intro">Review request information, fulfillment context, activity history, and current lifecycle status.</p>

      {status === 'loading' && <p role="status">Loading request…</p>}

      {(status === 'notfound' || status === 'error') && (
        <div className="panel" role="alert">
          <p>{status === 'notfound' ? 'This request could not be found.' : 'Request details could not be loaded.'}</p>
          <Link to="/admin/blood-requests" className="btn btn--secondary">Back to requests</Link>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="panel">
            <div className="reqd__title">
              <h2>{request.id}</h2>
              <strong className={request.type === 'Emergency' ? 'reqd__danger' : ''}>
                {request.type.toUpperCase()} · {request.priority.toUpperCase()}
              </strong>
              <span className="reqd__warn">{details?.statusTag ?? request.status.toUpperCase()}</span>
            </div>
            <p className="panel__hint">
              {request.hospital} · {request.bloodGroup} {request.component} · {request.units} units requested
              {details && ` · Submitted ${details.submitted}`}
            </p>
            {details && (
              <ol className="reqd__steps">
                {details.lifecycle.map((step) => (
                  <li key={step.label} className={`reqd__step reqd__step--${step.state}`}>{step.label}</li>
                ))}
              </ol>
            )}
          </section>

          <div className="reqd__grid">
            <section className="panel">
              <h2>Request information</h2>
              <dl className="reqd__info">
                <dt>Request type</dt><dd>{request.type}</dd>
                <dt>Blood group</dt><dd>{request.bloodGroup}</dd>
                <dt>Component</dt><dd>{request.component}</dd>
                <dt>Quantity requested</dt><dd>{request.units} units</dd>
                <dt>Required by</dt><dd>{details?.requiredBy ?? NOT_SUPPLIED}</dd>
                <dt>Requesting facility</dt><dd>{request.hospital}</dd>
                <dt>Requesting account</dt><dd>{details?.account ?? NOT_SUPPLIED}</dd>
              </dl>
            </section>

            <section className="panel">
              <h2>Potential source &amp; fulfillment</h2>
              {details ? (
                <>
                  <p><strong>{details.source.facility}</strong></p>
                  <p className="panel__hint">{details.source.snapshot}</p>
                  <p className="reqd__warn">{details.source.warning}</p>
                  <p className="panel__hint">{details.source.note}</p>
                </>
              ) : (
                <p className="panel__hint">Source and fulfillment details are not supplied for this request in the demo.</p>
              )}
            </section>
          </div>

          <section className="panel">
            <h2>Activity history</h2>
            {details ? (
              <>
                {details.activity.map((entry) => <p key={entry} className="reqd__entry">{entry}</p>)}
                <p className="reqd__warn">{details.exception}</p>
              </>
            ) : (
              <p className="panel__hint">Activity history is not supplied for this request in the demo.</p>
            )}
          </section>

          <section className="panel">
            <h2>System Admin oversight only</h2>
            <p className="panel__hint">
              Monitoring and audit only. No approve, reject, prepare, release, or dispatch controls. Clinical eligibility
              and final decisions remain with qualified healthcare professionals.
            </p>
          </section>
        </>
      )}
    </main>
  )
}

export default RequestDetails
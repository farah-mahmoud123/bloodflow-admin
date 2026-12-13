import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import { getAuditEventById } from '../../services/auditService'
import './AuditEventDetails.css'

function InfoList({ rows }) {
  return (
    <dl className="auditd__info">
      {rows.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  )
}

function AuditEventDetails() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'notfound' | 'error'

  useEffect(() => {
    let active = true
    setStatus('loading')
    getAuditEventById(id)
      .then((result) => {
        if (!active) return
        setEvent(result)
        setStatus(result ? 'ready' : 'notfound')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [id])

  const details = event?.details

  return (
    <main className="auditd">
      <PageHeader breadcrumb={['System Admin', 'Audit Logs', details?.code ?? id]} title="Audit Event Details" />
      <p className="auditd__intro">Inspect a recorded administrative event, its actor, target resource, changes, and audit context.</p>

      {status === 'loading' && <p role="status">Loading audit event…</p>}

      {(status === 'notfound' || status === 'error') && (
        <div className="panel" role="alert">
          <p>{status === 'notfound' ? 'This audit event could not be found.' : 'Audit event details could not be loaded.'}</p>
          <Link to="/admin/audit-logs" className="btn btn--secondary">Back to audit logs</Link>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="panel">
            <div className="auditd__title">
              <h2>{details?.code ?? event.action}</h2>
              {details ? (
                <>
                  <span className="auditd__warn">{details.tags[0]}</span>
                  <strong>{details.tags[1]}</strong>
                </>
              ) : (
                <strong>{event.outcome.toUpperCase()} · {event.category.toUpperCase()}</strong>
              )}
            </div>
            <p className="panel__hint">
              {details?.summary ?? `${event.action} · ${event.resource} · ${event.timestamp}`}
            </p>
          </section>

          {details ? (
            <>
              <div className="auditd__grid">
                <section className="panel"><h2>Actor information</h2><InfoList rows={details.actor} /></section>
                <section className="panel"><h2>Target resource</h2><InfoList rows={details.target} /></section>
              </div>

              <section className="panel">
                <h2>Recorded change</h2>
                <div className="auditd__change">
                  <div><small>BEFORE</small><strong>{details.before}</strong></div>
                  <div className="auditd__after"><small>AFTER</small><strong>{details.after}</strong></div>
                </div>
              </section>

              <section className="panel">
                <h2>Event context &amp; verification</h2>
                {details.context.map((line) => <p key={line} className="auditd__entry">{line}</p>)}
              </section>

              <section className="panel">
                <h2>Immutable audit record · Read-only view</h2>
                <p className="panel__hint">{details.immutableNote}</p>
              </section>
            </>
          ) : (
            <section className="panel">
              <h2>Event details</h2>
              <p className="panel__hint">
                Actor, target resource, recorded change and context are not supplied for this event in the demo.
                This is an immutable, read-only audit record.
              </p>
            </section>
          )}
        </>
      )}
    </main>
  )
}

export default AuditEventDetails
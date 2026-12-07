import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatusBadge from '../../components/common/StatusBadge'
import { getOrganizationById } from '../../services/organizationService'
import './OrganizationDetails.css'

const NOT_PROVIDED = 'Not provided · verification required'

function OrganizationDetails() {
  const { id } = useParams()
  const [org, setOrg] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'notfound' | 'error'

  useEffect(() => {
    let active = true
    setStatus('loading')
    getOrganizationById(id)
      .then((result) => {
        if (!active) return
        setOrg(result)
        setStatus(result ? 'ready' : 'notfound')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [id])

  const details = org?.details
  const statusLabel = org?.status === 'Pending' ? 'Pending Verification' : org?.status

  return (
    <main className="orgd">
      <PageHeader breadcrumb={['System Admin', 'Organizations', details?.code ?? id]} title="Organization Details" />
      <p className="orgd__intro">Review organization information, verification evidence, linked activity, and account status.</p>

      {status === 'loading' && <p role="status">Loading organization…</p>}

      {(status === 'notfound' || status === 'error') && (
        <div className="panel" role="alert">
          <p>
            {status === 'notfound'
              ? 'This organization could not be found.'
              : 'Organization details could not be loaded.'}
          </p>
          <Link to="/admin/organizations" className="btn btn--secondary">Back to organizations</Link>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="panel orgd__header">
            <div className="orgd__title">
              <h2>{org.name}</h2>
              {details && <span className="orgd__code">{details.code}</span>}
              <strong>{org.type.toUpperCase()}</strong>
              <StatusBadge tone={org.status === 'Active' ? 'success' : 'warning'}>{statusLabel}</StatusBadge>
            </div>
            <p className="panel__hint">
              {details ? details.summary : `${org.location} · Verification details are not supplied for this organization in the demo.`}
            </p>
          </section>

          <div className="orgd__grid">
            <section className="panel">
              <h2>Organization profile</h2>
              <dl className="orgd__profile">
                <dt>Legal name</dt><dd>{details?.legalName ?? org.name}</dd>
                <dt>Organization type</dt><dd>{org.type}</dd>
                <dt>Location</dt><dd>{details?.locationLong ?? org.location}</dd>
                <dt>Primary contact</dt><dd>{details ? details.primaryContact ?? NOT_PROVIDED : org.email ?? NOT_PROVIDED}</dd>
                <dt>Contact phone</dt><dd>{details ? details.contactPhone ?? NOT_PROVIDED : org.phone ?? NOT_PROVIDED}</dd>
                {details && (<><dt>Submitted</dt><dd>{details.submitted}</dd></>)}
              </dl>
            </section>

            <section className="panel">
              <h2>Verification checklist</h2>
              {details ? (
                <>
                  {details.checklist.map((item) => (
                    <div key={item.name} className="orgd__check">
                      <strong>{item.name}</strong>
                      <span className={item.tone === 'warn' ? 'orgd__warn' : 'orgd__ok'}>{item.state}</span>
                    </div>
                  ))}
                  <p className="orgd__warn orgd__blocked">{details.blockedNote}</p>
                </>
              ) : (
                <p className="panel__hint">Checklist data is not available for this organization in the demo.</p>
              )}
            </section>
          </div>

          <section className="panel">
            <h2>Linked platform activity</h2>
            {details ? (
              <p className="orgd__activity">
                {details.linkedActivity.map((entry) => <span key={entry}>{entry}</span>)}
              </p>
            ) : (
              <p className="panel__hint">Linked activity is not available for this organization in the demo.</p>
            )}
          </section>

          <section className="panel">
            <h2>Verification history</h2>
            {details ? (
              details.history.map((entry) => (
                <p key={entry.date} className={`orgd__history ${entry.flagged ? 'orgd__warn' : ''}`}>
                  {entry.date} · {entry.text}
                </p>
              ))
            ) : (
              <p className="panel__hint">Verification history is not available for this organization in the demo.</p>
            )}
          </section>
        </>
      )}
    </main>
  )
}

export default OrganizationDetails
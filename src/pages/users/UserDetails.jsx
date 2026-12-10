import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import ConfirmationModal from '../../components/common/ConfirmationModal'
import { getUserById } from '../../services/userService'
import { SUPPORTED_ROLE_SUMMARIES } from '../../data/userDetailsData'
import { ROLE_DETAILS } from '../../utils/constants'
import './UserDetails.css'

const CONFIRM_ACTIONS = {
  reset: { label: 'Reset credentials', message: 'This would start a secure credential reset for this account.' },
  role: { label: 'Change role', message: 'Role changes stay pending until identity and organization verification are complete.' },
  suspend: { label: 'Suspend account', message: 'This would suspend the account and block sign-in.' },
}

function UserDetails() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'notfound' | 'error'
  const [pendingAction, setPendingAction] = useState(null)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    setStatus('loading')
    getUserById(id)
      .then((result) => {
        if (!active) return
        setUser(result)
        setStatus(result ? 'ready' : 'notfound')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [id])

  const confirmAction = () => {
    const { label } = CONFIRM_ACTIONS[pendingAction]
    setNotice(`${label}: simulated only. No change was made and no audit event was written because there is no backend yet.`)
    setPendingAction(null)
  }

  const details = user?.details
  const roleLabel = user ? ROLE_DETAILS[user.role].label : ''

  return (
    <main className="userd">
      <PageHeader breadcrumb={['System Admin', 'User Management', details?.code ?? id]} title="User Details" />
      <p className="userd__intro">Review account identity, verified organization, role permissions, activity, and account status.</p>

      {status === 'loading' && <p role="status">Loading user…</p>}

      {(status === 'notfound' || status === 'error') && (
        <div className="panel" role="alert">
          <p>{status === 'notfound' ? 'This user could not be found.' : 'User details could not be loaded.'}</p>
          <Link to="/admin/users" className="btn btn--secondary">Back to users</Link>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="panel">
            <div className="userd__title">
              <h2>{user.name}</h2>
              {details && <span className="userd__code">{details.code}</span>}
              <strong>{roleLabel.toUpperCase()} · {user.status.toUpperCase()}</strong>
              {details && <span className="userd__ok">{details.tag}</span>}
            </div>
            <p className="panel__hint">
              {user.organization ?? 'No organization'} · {user.email}
              {details && ` · Account created ${details.accountCreated} · Last sign-in ${details.lastSignIn}`}
            </p>
          </section>

          <div className="userd__grid">
            <section className="panel">
              <h2>Profile &amp; verification</h2>
              <dl className="userd__profile">
                <dt>Email</dt><dd>{user.email}</dd>
                <dt>Phone</dt><dd>{user.phone}</dd>
                <dt>Organization</dt><dd>{user.organization ?? '—'}</dd>
                <dt>Verification</dt><dd>{details?.verification ?? user.status}</dd>
                <dt>Account created</dt><dd>{details?.accountCreated ?? 'Not supplied in this demo'}</dd>
              </dl>
            </section>

            <section className="panel">
              <h2>{details?.pendingRoleTitle ?? `Role: ${roleLabel}`}</h2>
              {details ? (
                <ul className="userd__perms">
                  {details.permissions.map((item) => (
                    <li key={item.text} className={item.allowed ? 'userd__ok' : 'userd__warn'}>• {item.text}</li>
                  ))}
                </ul>
              ) : (
                <p className="panel__hint">Role permission details are not supplied for this account in the demo.</p>
              )}
            </section>

            <section className="panel">
              <h2>Supported platform roles</h2>
              <ul className="userd__roles">
                {SUPPORTED_ROLE_SUMMARIES.map((role) => (
                  <li key={role.name}><strong>{role.name}</strong> <span>{role.text}</span></li>
                ))}
              </ul>
            </section>

            <section className="panel">
              <h2>Recent account activity</h2>
              {details ? (
                <ul className="userd__activity">
                  {details.activity.map((entry) => <li key={entry}>{entry}</li>)}
                </ul>
              ) : (
                <p className="panel__hint">Recent activity is not supplied for this account in the demo.</p>
              )}
            </section>
          </div>

          <section className="panel">
            <h2>Account management</h2>
            <div className="userd__actions">
              <button type="button" className="btn btn--secondary" onClick={() => setNotice('Edit profile: the edit form is not part of the supplied design yet, so nothing was changed.')}>Edit profile</button>
              <button type="button" className="btn btn--secondary" onClick={() => setPendingAction('reset')}>Reset credentials</button>
              <button type="button" className="btn userd__navy" onClick={() => setPendingAction('role')}>Change role</button>
              <button type="button" className="btn btn--primary" onClick={() => setPendingAction('suspend')}>Suspend account</button>
            </div>
            <p className="panel__hint">
              Role changes remain pending until identity and organization verification are complete. Enforce least-privilege
              checks and write an immutable audit event for every attempted or completed change.
            </p>
            {notice && <p className="userd__notice" role="status">{notice}</p>}
          </section>
        </>
      )}

      {pendingAction && (
        <ConfirmationModal
          title={CONFIRM_ACTIONS[pendingAction].label}
          message={CONFIRM_ACTIONS[pendingAction].message}
          confirmLabel="Confirm"
          onConfirm={confirmAction}
          onCancel={() => setPendingAction(null)}
        />
      )}
    </main>
  )
}

export default UserDetails
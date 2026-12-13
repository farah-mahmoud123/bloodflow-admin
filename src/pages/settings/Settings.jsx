import { useEffect, useState } from 'react'
import { User } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import { getSettings } from '../../services/settingsService'
import './Settings.css'

function Settings() {
  const [settings, setSettings] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [notice, setNotice] = useState('')

  const load = () => {
    setStatus('loading')
    getSettings()
      .then((result) => {
        setSettings(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }

  useEffect(load, [])

  return (
    <main className="settings">
      <PageHeader breadcrumb={['System Admin', 'Settings & Profile']} title="Settings & Profile" />
      <p className="settings__intro">Manage your profile, account security, notification preferences, and workspace settings.</p>

      {status === 'loading' && <p role="status">Loading settings…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Settings could not be loaded.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="panel settings__profile">
            <span className="settings__avatar" aria-hidden="true"><User size={26} /></span>
            <div className="settings__who">
              <h2>{settings.profile.name}</h2>
              <p>{settings.profile.role}</p>
              <p>{settings.profile.email}</p>
              <p className="panel__hint">{settings.profile.note}</p>
            </div>
            <div className="settings__status">
              <strong>{settings.profile.status}</strong>
              <span>{settings.profile.updated}</span>
            </div>
          </section>

          <div className="settings__grid">
            <section className="panel">
              <h2>Account security</h2>
              <dl className="settings__list">
                {settings.security.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <p className="panel__hint">{settings.securityNote}</p>
            </section>

            <section className="panel">
              <h2>Workspace preferences</h2>
              <dl className="settings__list">
                {settings.preferences.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>
          </div>

          <section className="panel">
            <h2>Account actions &amp; session policy</h2>
            <div className="settings__policy">
              <p className="panel__hint">{settings.policy}</p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setNotice('Save is simulated in this demo. No settings were changed.')}
              >
                Save Changes
              </button>
            </div>
            <p className="panel__hint">{settings.policyNote}</p>
            {notice && <p className="settings__notice" role="status">{notice}</p>}
          </section>
        </>
      )}
    </main>
  )
}

export default Settings
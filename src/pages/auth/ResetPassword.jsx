import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard'

function PasswordField({ id, label, value, onChange }) {
  const [shown, setShown] = useState(false)
  return (
    <>
      <label htmlFor={id}>{label} *</label>
      <div className="auth-card__password">
        <input id={id} type={shown ? 'text' : 'password'} value={value} onChange={onChange} />
        <button type="button" onClick={() => setShown((current) => !current)}>{shown ? 'Hide' : 'Show'}</button>
      </div>
    </>
  )
}

function ResetPassword() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!password || !confirm) {
      setError('Enter and confirm your new password.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setError('')
    // Simulated only: no credential is changed
    navigate('/reset-complete')
  }

  return (
    <AuthCard title="Reset password" subtitle="Choose a new password for your demo account.">
      <form className="auth-card__actions" onSubmit={handleSubmit} noValidate>
        <p className="auth-card__required">* Required fields</p>
        <PasswordField id="new-password" label="New password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <PasswordField id="confirm-password" label="Confirm password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        {error && <p className="auth-card__error">{error}</p>}
        <p className="auth-card__help">
          The demo illustrates required and matching fields only. Final password rules need an approved policy.
        </p>
        <button type="submit" className="auth-card__button">Reset password</button>
        <Link to="/login" className="auth-card__link">Back to sign in</Link>
      </form>
    </AuthCard>
  )
}

export default ResetPassword
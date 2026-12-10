import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    // Simulated only: no message is sent
    navigate('/check-email', { state: { email: email.trim() } })
  }

  return (
    <AuthCard
      title="Forgot password?"
      subtitle="Enter the email used for your demo account."
      footnote="A prototype example only; no message is delivered."
    >
      <form className="auth-card__actions" onSubmit={handleSubmit} noValidate>
        <p className="auth-card__required">* Required field</p>
        <label htmlFor="email">Email address *</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {error && <p className="auth-card__error">{error}</p>}
        <button type="submit" className="auth-card__button">Send reset link</button>
        <Link to="/login" className="auth-card__link">Back to sign in</Link>
      </form>
    </AuthCard>
  )
}

export default ForgotPassword
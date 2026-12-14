import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import logo from '../../assets/bloodflow-logo.jpeg'
import './Login.css'
import './LoginStates.css'

const ALERTS = {
  invalid: 'Email or password is incorrect. Check your details and try again.',
  unavailable: 'Sign-in is unavailable in this example. Your details have not been submitted.',
}

function Login() {
  const navigate = useNavigate()
  // The ?state= value only simulates the design's failure screens; there is no real authentication
  const [searchParams] = useSearchParams()
  const scenario = searchParams.get('state')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [alertMessage, setAlertMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setAlertMessage('')
    const newErrors = {}
    if (!email.trim()) newErrors.email = 'Enter your email address.'
    if (!password) newErrors.password = 'Enter your password.'
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // Simulated only: no request is sent and nothing is authenticated
    setLoading(true)
    setTimeout(() => {
      if (ALERTS[scenario]) {
        setAlertMessage(ALERTS[scenario])
        setLoading(false)
      } else {
        navigate('/admin/dashboard')
      }
    }, 600)
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        <img className="login-card__logo" src={logo} alt="BloodFlow" />
        <h1>Welcome to BloodFlow</h1>
        <p className="login-card__subtitle">Sign in to your System Admin workspace.</p>
        <p className="login-card__banner">Graduation-project demo · No real authentication</p>
        {alertMessage && <p className="login-card__alert" role="alert">{alertMessage}</p>}
        <p className="login-card__required">* Required fields</p>

        <label htmlFor="email">Email address *</label>
        <input
          id="email"
          type="email"
          className={errors.email ? 'is-invalid' : ''}
          value={email}
          readOnly={loading}
          placeholder="Enter your email address"
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="login-card__error">{errors.email}</p>}
        {loading && <p className="login-card__readonly">Read-only — not editable.</p>}

        <label htmlFor="password">Password *</label>
        <div className="login-card__password">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            className={errors.password ? 'is-invalid' : ''}
            value={password}
            readOnly={loading}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="button" onClick={() => setShowPassword((shown) => !shown)}>
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        {errors.password && <p className="login-card__error">{errors.password}</p>}
        {loading && <p className="login-card__readonly">Read-only — not editable.</p>}

        <Link className="login-card__forgot" to="/forgot-password">Forgot password?</Link>

        <button className="login-card__submit" type="submit" disabled={loading}>
          {loading ? 'Working…' : 'Sign in'}
        </button>
        <p className="login-card__note">
          {loading ? 'Demo loading state — no request has been sent.' : 'Demo only · No credentials are submitted.'}
        </p>
      </form>
    </main>
  )
}

export default Login
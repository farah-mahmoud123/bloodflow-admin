import { Link } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard'

function LinkUnavailable() {
  return (
    <AuthCard title="This link is unavailable" subtitle="Return to recovery to request another example link.">
      <p className="auth-card__warning">
        Example unavailable-link state; no expiry duration or token policy is assumed.
      </p>
      <div className="auth-card__actions">
        <Link to="/forgot-password" className="auth-card__button">Request another link</Link>
        <Link to="/login" className="auth-card__link">Back to sign in</Link>
      </div>
    </AuthCard>
  )
}

export default LinkUnavailable
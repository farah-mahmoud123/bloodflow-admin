import { Link } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard'

function SessionExpired() {
  return (
    <AuthCard
      title="Session expired"
      subtitle="Sign in again before returning to an authorized view."
      footnote="Return only to a permitted destination."
    >
      <p className="auth-card__warning">Demo state — no actual session has been ended.</p>
      <p className="auth-card__text">
        If an action may already have been submitted, verify its outcome before retrying. Signing in does not
        automatically replay it.
      </p>
      <Link to="/login" className="auth-card__button">Sign in again</Link>
    </AuthCard>
  )
}

export default SessionExpired
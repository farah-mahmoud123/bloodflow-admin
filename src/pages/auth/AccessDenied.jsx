import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard'

function AccessDenied() {
  const navigate = useNavigate()

  return (
    <AuthCard
      title="Access denied"
      subtitle="Your current access does not allow this view."
      footnote="An alert or report link does not grant access to its source record."
    >
      <p className="auth-card__text">No restricted record information is displayed.</p>
      <div className="auth-card__actions">
        <button type="button" className="auth-card__button auth-card__button--secondary" onClick={() => navigate(-1)}>
          Go back
        </button>
        <Link to="/login" className="auth-card__button">Sign in</Link>
      </div>
    </AuthCard>
  )
}

export default AccessDenied
import { Link } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard'

function ResetComplete() {
  return (
    <AuthCard title="Reset complete" subtitle="Your password reset is complete in this screen simulation.">
      <p className="auth-card__success">No real account or credential was changed.</p>
      <Link to="/login" className="auth-card__button">Back to sign in</Link>
    </AuthCard>
  )
}

export default ResetComplete
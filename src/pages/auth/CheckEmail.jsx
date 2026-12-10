import { Link, useLocation } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard'

function CheckEmail() {
  const { state } = useLocation()

  return (
    <AuthCard
      title="Check your email"
      subtitle="If a demo account exists for this address, a recovery link would be sent."
      footnote="This message does not confirm that an account exists."
    >
      <p className="auth-card__success">Demo outcome only — no email has been sent.</p>
      {state?.email && <p className="auth-card__email">{state.email}</p>}
      <Link to="/login" className="auth-card__button">Back to sign in</Link>
    </AuthCard>
  )
}

export default CheckEmail
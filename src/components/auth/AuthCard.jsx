import logo from '../../assets/bloodflow-logo.jpeg'
import './AuthCard.css'

// Shared shell for the account recovery and session screens
function AuthCard({ title, subtitle, children, footnote }) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <img className="auth-card__logo" src={logo} alt="BloodFlow" />
        <h1>{title}</h1>
        <p className="auth-card__subtitle">{subtitle}</p>
        <p className="auth-card__banner">Graduation-project demo · No real authentication</p>
        {children}
        {footnote && <p className="auth-card__footnote">{footnote}</p>}
      </div>
    </main>
  )
}

export default AuthCard
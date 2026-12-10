import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import { getOrganizations } from '../../services/organizationService'
import { ROLES, ROLE_DETAILS } from '../../utils/constants'
import './AddUser.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ORG_REQUIRED_ROLES = [ROLES.HOSPITAL_STAFF, ROLES.BLOOD_BANK_STAFF]
const EMPTY_FORM = { fullName: '', email: '', phone: '', role: '', organization: '' }

function AddUser() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [organizations, setOrganizations] = useState([])
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    getOrganizations().then((all) => setOrganizations(all.filter((org) => org.status === 'Active')))
  }, [])

  const setField = (name) => (event) => {
    setForm({ ...form, [name]: event.target.value })
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Enter the full name.'
    if (!EMAIL_PATTERN.test(form.email.trim())) next.email = 'Invalid email format. Enter a valid address before sending the invitation.'
    if (!form.role) next.role = 'Choose one platform role.'
    if (ORG_REQUIRED_ROLES.includes(form.role) && !form.organization) {
      next.organization = 'Organization required. Hospital/Bank Staff must be linked to a verified organization.'
    }
    setErrors(next)
    setSubmitted(Object.keys(next).length === 0)
  }

  return (
    <main className="addu">
      <PageHeader breadcrumb={['System Admin', 'User Management', 'Add User']} title="Add User" />
      <p className="addu__intro">Create a verified account and assign the correct platform role and organization.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="addu__layout">
          <section className="panel addu__fields">
            <h2>Account information</h2>
            <label>Full name *
              <input value={form.fullName} onChange={setField('fullName')} />
              {errors.fullName && <small className="addu__error">{errors.fullName}</small>}
            </label>
            <label>Email address *
              <input type="email" value={form.email} onChange={setField('email')} />
              <small>Invitation will be sent to this address.</small>
              {errors.email && <small className="addu__error">{errors.email}</small>}
            </label>
            <label>Phone number
              <input value={form.phone} onChange={setField('phone')} />
            </label>
            <label>Platform role *
              <select value={form.role} onChange={setField('role')}>
                <option value="">Select a role</option>
                {Object.entries(ROLE_DETAILS).map(([value, role]) => (
                  <option key={value} value={value}>{role.label}</option>
                ))}
              </select>
              {errors.role && <small className="addu__error">{errors.role}</small>}
            </label>
            <label>Organization
              <select value={form.organization} onChange={setField('organization')}>
                <option value="">No organization</option>
                {organizations.map((org) => <option key={org.id} value={org.id}>{org.name}</option>)}
              </select>
              <small>Required for Hospital Staff and Blood Bank Staff.</small>
              {errors.organization && <small className="addu__error">{errors.organization}</small>}
            </label>
            <label>Account verification
              <input value="Pending verification · verify organization affiliation before activation" readOnly />
            </label>
          </section>

          <section className="panel">
            <h2>Assign one platform role</h2>
            <ul className="addu__roles">
              {Object.entries(ROLE_DETAILS).map(([value, role]) => (
                <li key={value} className={form.role === value ? 'addu__role addu__role--selected' : 'addu__role'}>
                  <strong>{role.label}</strong>
                  <span>{role.description}</span>
                </li>
              ))}
            </ul>
            <p className="addu__warn">
              Role is assigned by an authorized administrator and enforced by backend permissions; users cannot elevate their role at login.
            </p>
          </section>
        </div>

        <section className="panel addu__footer">
          <p className="panel__hint">
            No password is created or displayed by the administrator. Use a secure invitation and account-verification flow.
          </p>
          <div className="addu__actions">
            <Link to="/admin/users" className="btn btn--secondary">Cancel</Link>
            <button type="submit" className="btn btn--primary">Create account &amp; send invite</button>
          </div>
          {submitted && (
            <p className="addu__success" role="status">
              Invitation queued (simulated). No email was sent and no account was created because there is no backend yet.
              The account would remain pending until required verification is complete.
            </p>
          )}
        </section>
      </form>
    </main>
  )
}

export default AddUser
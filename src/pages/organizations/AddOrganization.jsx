import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import { ORGANIZATION_TYPES } from '../../data/organizationsData'
import { GOVERNORATES } from '../../utils/referenceData'
import './AddOrganization.css'

const EVIDENCE = [
  { key: 'license', label: 'Facility license' },
  { key: 'address', label: 'Proof of address' },
  { key: 'representative', label: 'Authorized representative ID' },
]

const EMPTY_FORM = {
  legalName: '', type: '', licenseNumber: '', contactName: '',
  contactEmail: '', contactPhone: '', governorateId: '', city: '', address: '',
}

function AddOrganization() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [files, setFiles] = useState({}) // stores file NAMES only; nothing is uploaded
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const setField = (name) => (event) => setForm({ ...form, [name]: event.target.value })

  const setFile = (key) => (event) => {
    const file = event.target.files[0]
    setFiles({ ...files, [key]: file ? file.name : undefined })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.legalName.trim()) next.legalName = 'Enter the legal organization name.'
    if (!form.type) next.type = 'Choose Hospital or Blood Bank.'
    if (!form.licenseNumber.trim()) next.licenseNumber = 'License number required. Enter a valid registration or license reference.'
    if (EVIDENCE.some(({ key }) => !files[key])) next.evidence = 'Representative ID missing. Upload all mandatory verification documents.'
    setErrors(next)
    setSubmitted(Object.keys(next).length === 0)
  }

  return (
    <main className="orgf">
      <PageHeader breadcrumb={['System Admin', 'Organizations', 'Add Organization']} title="Add Organization" />
      <p className="orgf__intro">Register a hospital or blood bank and collect the evidence required for verification.</p>

      <form className="orgf__layout" onSubmit={handleSubmit} noValidate>
        <section className="panel orgf__fields">
          <h2>Organization information</h2>

          <label>Legal organization name *
            <input value={form.legalName} onChange={setField('legalName')} />
            {errors.legalName && <small className="orgf__error">{errors.legalName}</small>}
          </label>
          <label>Organization type *
            <select value={form.type} onChange={setField('type')}>
              <option value="">Select type</option>
              {ORGANIZATION_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
            <small>Choose Hospital or Blood Bank.</small>
            {errors.type && <small className="orgf__error">{errors.type}</small>}
          </label>
          <label>Registration / license number *
            <input value={form.licenseNumber} onChange={setField('licenseNumber')} />
            {errors.licenseNumber && <small className="orgf__error">{errors.licenseNumber}</small>}
          </label>
          <label>Primary contact name
            <input value={form.contactName} onChange={setField('contactName')} />
          </label>
          <label>Contact email
            <input type="email" value={form.contactEmail} onChange={setField('contactEmail')} />
          </label>
          <label>Contact phone
            <input value={form.contactPhone} onChange={setField('contactPhone')} />
          </label>
          <label>Governorate
            {/* Value is the backend Governorate Id; names come from the backend seed data (Arabic) */}
            <select value={form.governorateId} onChange={setField('governorateId')}>
              <option value="">Select governorate</option>
              {GOVERNORATES.map((governorate) => (
                <option key={governorate.id} value={governorate.id}>{governorate.name}</option>
              ))}
            </select>
          </label>
          <label>City / district
            <input value={form.city} onChange={setField('city')} />
          </label>
          <label>Registered address
            <input value={form.address} onChange={setField('address')} />
          </label>
        </section>

        <section className="panel orgf__evidence">
          <h2>Required verification evidence</h2>
          {EVIDENCE.map(({ key, label }) => (
            <div key={key} className="orgf__file">
              <strong>{label}</strong>
              <span className={files[key] ? 'orgf__ok' : 'orgf__warn'}>
                {files[key] ? `Selected · ${files[key]}` : 'Missing · Required before approval'}
              </span>
              <input type="file" aria-label={label} onChange={setFile(key)} />
            </div>
          ))}
          {errors.evidence && <p className="orgf__error">{errors.evidence}</p>}

          <h3>Verification workflow</h3>
          <p className="panel__hint">Submitted → Under Review → Verified / Rejected</p>
          <p className="orgf__warn orgf__strong">
            Organization remains Pending Verification until all required evidence is reviewed and approved.
          </p>
          <p className="panel__hint">Inventory and request workflows remain unavailable until verification is complete.</p>

          <div className="orgf__actions">
            <button type="submit" className="btn btn--primary">Submit for verification</button>
            <Link to="/admin/organizations" className="btn btn--secondary">Cancel</Link>
          </div>

          {submitted && (
            <p className="orgf__success" role="status">
              Submitted for verification (simulated). No record was created because there is no backend yet.
              Status would remain Pending Verification.
            </p>
          )}
        </section>
      </form>
    </main>
  )
}

export default AddOrganization
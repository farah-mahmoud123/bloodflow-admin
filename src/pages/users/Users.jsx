import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getUsers } from '../../services/userService'
import { USER_STATUSES } from '../../data/usersData'
import { ROLE_DETAILS } from '../../utils/constants'
import './Users.css'

const statusTone = { Active: 'success', 'Pending Verification': 'warning', Suspended: 'danger' }

function Users() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const load = () => {
    setStatus('loading')
    getUsers()
      .then((data) => {
        setItems(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error')) // filters stay as they are
  }

  useEffect(load, [])

  const count = (value) => items.filter((user) => user.status === value).length

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return items.filter((user) => {
      const matchesText = !term || [user.name, user.email, user.phone].some((v) => v.toLowerCase().includes(term))
      return matchesText && (!roleFilter || user.role === roleFilter) && (!statusFilter || user.status === statusFilter)
    })
  }, [items, search, roleFilter, statusFilter])

  const clearFilters = () => {
    setSearch('')
    setRoleFilter('')
    setStatusFilter('')
  }

  return (
    <main className="users">
      <PageHeader breadcrumb={['System Admin', 'User Management']} title="User Management">
        <button type="button" className="btn btn--primary" onClick={() => navigate('/admin/users/new')}>
          + Add User
        </button>
      </PageHeader>
      <p className="users__intro">Manage platform accounts, assigned roles, organization access, and account status.</p>

      {status === 'loading' && <p role="status">Loading users…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>Users could not be loaded. Your search and filters were kept.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="users__stats">
            <StatCard label="Total Users" value={items.length} detail={`${Object.keys(ROLE_DETAILS).length} supported roles · ${items.length} illustrative accounts`} />
            <StatCard label="Active Users" value={count('Active')} detail="Currently active accounts" />
            <StatCard label="Pending Verification" value={count('Pending Verification')} detail="Awaiting account verification" />
            <StatCard label="Suspended Users" value={count('Suspended')} detail="No suspended demo accounts" />
          </section>

          <section className="users__filters">
            <label>
              Search
              <input type="search" placeholder="Search name, email, or phone..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <label>
              Role
              <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
                <option value="">All roles</option>
                {Object.entries(ROLE_DETAILS).map(([value, role]) => (
                  <option key={value} value={value}>{role.label}</option>
                ))}
              </select>
            </label>
            <label>
              Status
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="">All statuses</option>
                {USER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          </section>

          <section className="panel">
            <div className="panel__title-row">
              <h2>All users</h2>
              <span className="panel__hint">Illustrative demo data · {filtered.length} users</span>
            </div>

            {filtered.length === 0 ? (
              <div className="users__empty">
                <p>No users match your search or filters.</p>
                <button type="button" className="btn btn--secondary" onClick={clearFilters}>Clear filters</button>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="table users__table">
                  <thead>
                    <tr>
                      <th>User</th><th>Role</th><th>Organization</th><th>Email / Phone</th><th>Status</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((user) => (
                      <tr key={user.id}>
                        <td><strong>{user.name}</strong></td>
                        <td>{ROLE_DETAILS[user.role].label}</td>
                        <td>{user.organization ?? '—'}</td>
                        <td>{user.email}<br />{user.phone}</td>
                        <td><StatusBadge tone={statusTone[user.status]}>{user.status}</StatusBadge></td>
                        <td><Link to={`/admin/users/${user.id}`}>View profile</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  )
}

export default Users
import { useState } from 'react'
import { NavLink, Link, Outlet } from 'react-router-dom'
import {
  LayoutGrid, Building2, Users, Layers, ClipboardList, ArrowLeftRight,
  ChartColumn, Bell, FileText, SlidersHorizontal, Search, Menu,
} from 'lucide-react'
import logo from '../assets/bloodflow-logo.jpeg'
import './AdminLayout.css'

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/admin/organizations', label: 'Organizations', icon: Building2 },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/inventory', label: 'Inventory', icon: Layers },
  { to: '/admin/blood-requests', label: 'Blood Requests', icon: ClipboardList },
  { to: '/admin/transfers', label: 'Transfers', icon: ArrowLeftRight },
  { to: '/admin/reports', label: 'Reports & AI Insights', icon: ChartColumn },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell },
  { to: '/admin/audit-logs', label: 'Audit Logs', icon: FileText },
  { to: '/admin/settings', label: 'Settings', icon: SlidersHorizontal },
]

function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="admin-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__logo">
          <img src={logo} alt="BloodFlow" />
        </div>
        <p className="sidebar__role">SYSTEM ADMIN</p>
        <nav className="sidebar__nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeMenu}
              className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <p className="sidebar__note">
          Graduation-project demo
          <br />
          No live services or clinical decisions.
        </p>
      </aside>
      {menuOpen && <div className="backdrop" onClick={closeMenu} />}

      <div className="admin-main">
        <header className="topbar">
          <button type="button" className="menu-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <Menu size={22} />
          </button>
          <label className="topbar__search">
            <Search size={16} aria-hidden="true" />
            <input type="search" aria-label="Search" placeholder="Search organizations, users, records" />
          </label>
          <Link to="/admin/notifications" className="topbar__notifications">
            <Bell size={16} aria-hidden="true" />
            8 unread
          </Link>
          <div className="topbar__user">
            <span className="topbar__avatar">DA</span>
            <div>
              <strong>Demo Admin</strong>
              <small>System Admin</small>
            </div>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  )
}

export default AdminLayout
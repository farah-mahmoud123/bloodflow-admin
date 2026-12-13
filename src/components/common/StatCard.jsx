import {
  Building2, Building, Users, UserCheck, UserX, Box, ClipboardList, Droplet, FileClock,
  Layers, CalendarClock, TriangleAlert, Siren, Workflow, Truck, ArrowLeftRight, Clock,
  TrendingUp, Lightbulb, Database, Bell, FileText, CircleX, ShieldCheck,
} from 'lucide-react'
import './common.css'

// Each card picks its icon from its label, so pages do not need to pass one
const ICONS_BY_LABEL = {
  Organizations: Building2,
  'Total Organizations': Building2,
  Hospitals: Building,
  'Blood Banks': Droplet,
  'Pending Verification': FileClock,
  Users: Users,
  'Total Users': Users,
  'Active Users': UserCheck,
  'Suspended Users': UserX,
  'Total units': Box,
  'Total Units': Box,
  'Total requests': ClipboardList,
  'Total Requests': ClipboardList,
  'Facilities Reporting': Building2,
  'Near Expiry': CalendarClock,
  'Critical Shortage': TriangleAlert,
  'Pending Review': FileClock,
  'Emergency Requests': Siren,
  'In Progress': Workflow,
  'Total Transfers': ArrowLeftRight,
  'Awaiting Dispatch': Truck,
  'In Transit': ArrowLeftRight,
  'Delayed Transfers': FileClock,
  'Reports Generated': ClipboardList,
  'Inventory Trends': TrendingUp,
  'Active Insights': Lightbulb,
  'Data Coverage': Database,
  'Signal Status': Bell,
  Confidence: TrendingUp,
  'Affected Facilities': Building2,
  'Analysis Window': Clock,
  'Events Today': FileText,
  'Failed Actions': CircleX,
  'Privileged Actions': ShieldCheck,
  'Active Actors': Users,
}

// dotColor: when given, a colored dot replaces the icon (used by the alerts screen)
function StatCard({ label, value, detail, dotColor }) {
  const Icon = ICONS_BY_LABEL[label] ?? Layers

  return (
    <div className="stat-card">
      {dotColor ? (
        <span
          aria-hidden="true"
          style={{ position: 'absolute', top: 20, right: 20, width: 16, height: 16, borderRadius: '50%', background: dotColor }}
        />
      ) : (
        <span className="stat-card__icon" aria-hidden="true">
          <Icon size={20} />
        </span>
      )}
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">{value}</p>
      <p className="stat-card__detail">{detail}</p>
    </div>
  )
}

export default StatCard
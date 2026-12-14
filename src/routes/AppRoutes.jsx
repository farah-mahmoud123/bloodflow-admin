import { Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import Login from '../pages/auth/Login'
import ForgotPassword from '../pages/auth/ForgotPassword'
import CheckEmail from '../pages/auth/CheckEmail'
import ResetPassword from '../pages/auth/ResetPassword'
import ResetComplete from '../pages/auth/ResetComplete'
import LinkUnavailable from '../pages/auth/LinkUnavailable'
import SessionExpired from '../pages/auth/SessionExpired'
import AccessDenied from '../pages/auth/AccessDenied'
import Dashboard from '../pages/dashboard/Dashboard'
import Organizations from '../pages/organizations/Organizations'
import OrganizationDetails from '../pages/organizations/OrganizationDetails'
import AddOrganization from '../pages/organizations/AddOrganization'
import Users from '../pages/users/Users'
import UserDetails from '../pages/users/UserDetails'
import AddUser from '../pages/users/AddUser'
import Inventory from '../pages/inventory/Inventory'
import InventoryRecordDetails from '../pages/inventory/InventoryRecordDetails'
import BloodRequests from '../pages/bloodRequests/BloodRequests'
import RequestDetails from '../pages/bloodRequests/RequestDetails'
import Transfers from '../pages/transfers/Transfers'
import TransferDetails from '../pages/transfers/TransferDetails'
import Reports from '../pages/reports/Reports'
import InventoryExpiryReport from '../pages/reports/InventoryExpiryReport'
import AiInsightDetails from '../pages/reports/AiInsightDetails'
import Notifications from '../pages/notifications/Notifications'
import AlertDetails from '../pages/notifications/AlertDetails'
import AuditLogs from '../pages/auditLogs/AuditLogs'
import AuditEventDetails from '../pages/auditLogs/AuditEventDetails'
import Settings from '../pages/settings/Settings'
import UiStandards from '../pages/uiStandards/UiStandards'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/check-email" element={<CheckEmail />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/reset-complete" element={<ResetComplete />} />
      <Route path="/link-unavailable" element={<LinkUnavailable />} />
      <Route path="/session-expired" element={<SessionExpired />} />
      <Route path="/access-denied" element={<AccessDenied />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="organizations" element={<Organizations />} />
        <Route path="organizations/new" element={<AddOrganization />} />
        <Route path="organizations/:id" element={<OrganizationDetails />} />
        <Route path="users" element={<Users />} />
        <Route path="users/new" element={<AddUser />} />
        <Route path="users/:id" element={<UserDetails />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="inventory/:id" element={<InventoryRecordDetails />} />
        <Route path="blood-requests" element={<BloodRequests />} />
        <Route path="blood-requests/:id" element={<RequestDetails />} />
        <Route path="transfers" element={<Transfers />} />
        <Route path="transfers/:id" element={<TransferDetails />} />
        <Route path="reports" element={<Reports />} />
        <Route path="reports/inventory-expiry" element={<InventoryExpiryReport />} />
        <Route path="reports/ai-stock-risk" element={<AiInsightDetails />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="notifications/:id" element={<AlertDetails />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="audit-logs/:id" element={<AuditEventDetails />} />
        <Route path="settings" element={<Settings />} />
        <Route path="ui-standards/:section" element={<UiStandards />} />
      </Route>

      {/* Temporary: the PDF has no "page not found" screen */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default AppRoutes
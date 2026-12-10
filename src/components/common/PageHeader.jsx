import './common.css'

// breadcrumb: array of strings, title: page title, children: action buttons
function PageHeader({ breadcrumb, title, children }) {
  return (
    <div className="page-header">
      <div>
        <p className="page-header__breadcrumb">{breadcrumb.join(' / ')}</p>
        <h1 className="page-header__title">{title}</h1>
      </div>
      <div className="page-header__actions">{children}</div>
    </div>
  )
}

export default PageHeader
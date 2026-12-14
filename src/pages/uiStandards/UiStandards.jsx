import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import { UI_STANDARDS } from '../../data/uiStandardsData'
import './UiStandards.css'

function Line({ line }) {
  switch (line.t) {
    case 'skeleton':
      return <div className="uis__skeleton"><span /><span /><span /></div>
    case 'circle':
      return <div className="uis__circle" aria-hidden="true" />
    case 'box':
      return <div className="uis__box"><strong>{line.x}</strong><span>{line.y}</span></div>
    case 'button':
      return <span className="uis__button">{line.x}</span>
    default:
      return <p className={`uis__line uis__line--${line.t}`}>{line.x}</p>
  }
}

function UiStandards() {
  const { section } = useParams()
  const page = UI_STANDARDS[section]

  if (!page) {
    return (
      <main className="uis">
        <div className="panel" role="alert">
          <p>This reference page does not exist.</p>
          <Link to="/admin/dashboard" className="btn btn--secondary">Back to dashboard</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="uis">
      <PageHeader breadcrumb={page.breadcrumb} title={page.title} />
      <p className="uis__intro">{page.intro}</p>

      <div className="uis__grid">
        {page.cards.map((card) => (
          <section key={card.title} className="panel">
            <h2 className={`uis__title uis__title--${card.tone}`}>{card.title}</h2>
            {card.lines.map((line, index) => <Line key={index} line={line} />)}
          </section>
        ))}
      </div>

      <p className="uis__rules">{page.rules.map((rule) => <span key={rule}>{rule}</span>)}</p>
    </main>
  )
}

export default UiStandards
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import { getAiInsight } from '../../services/reportService'
import './AiInsightDetails.css'

function AiInsightDetails() {
  const navigate = useNavigate()
  const [insight, setInsight] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  const load = () => {
    setStatus('loading')
    getAiInsight()
      .then((result) => {
        setInsight(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }

  useEffect(load, [])

  return (
    <main className="ai">
      <PageHeader breadcrumb={['System Admin', 'Reports & AI Insights', 'AI Insight Details']} title={insight?.title ?? 'AI Insight Details'}>
        <button type="button" className="btn btn--primary" onClick={() => navigate('/admin/reports')}>Back to Insights</button>
      </PageHeader>
      <p className="ai__intro">Review the evidence behind this illustrative stock-risk signal and its operational limitations.</p>

      {status === 'loading' && <p role="status">Loading insight…</p>}

      {status === 'error' && (
        <div className="panel" role="alert">
          <p>This insight could not be loaded.</p>
          <button type="button" className="btn btn--secondary" onClick={load}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <>
          <section className="ai__stats">
            {insight.stats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} detail={stat.detail} />
            ))}
          </section>

          <div className="ai__grid">
            <section className="panel">
              <h2>Signal summary</h2>
              <p className="ai__text">{insight.summary}</p>
              <p className="ai__badge">{insight.badge}</p>
              <div className="ai__meter" aria-hidden="true" />
              <p className="panel__hint">{insight.badgeNote}</p>
            </section>

            <section className="panel">
              <h2>Evidence &amp; source records</h2>
              <ul className="ai__list">
                {insight.evidence.map((line) => <li key={line}>• {line}</li>)}
              </ul>
              <p className="panel__hint">{insight.evidenceSource}</p>
            </section>
          </div>

          <section className="panel">
            <h2 className="ai__badge">Limitations &amp; safe interpretation</h2>
            {insight.limitations.map((line) => <p key={line} className="panel__hint">{line}</p>)}
          </section>

          <section className="panel">
            <p className="ai__meta">{insight.meta.map((item) => <span key={item}>{item}</span>)}</p>
            <p className="ai__followup">{insight.followUp}</p>
          </section>
        </>
      )}
    </main>
  )
}

export default AiInsightDetails
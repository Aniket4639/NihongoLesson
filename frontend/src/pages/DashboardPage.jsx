import { Link, useOutletContext } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { getContent, levels, sections } from '../data'

export default function DashboardPage() {
  const { user } = useOutletContext()
  return (
    <>
      <PageHeader
        title={user ? 'My dashboard' : 'Dashboard'}
        jp="ダッシュボード"
        subtitle={user ? `Hi, ${user.label}. What would you like to study today?` : 'Every level and every lesson, in one place.'}
        back="/"
      />
      <section className="section-tight">
        <div className="container stack">
          {levels.map((l) => (
            <article key={l.id} className="card dash-card" style={{ '--hue': l.hue }}>
              <div className="dash-head">
                <Link to={`/level/${l.id}`} className="dash-title">
                  <span className="level-badge">{l.name}</span>
                  <span>{l.label}</span>
                </Link>
                <Link to={`/level/${l.id}`} className="card-link">Overview →</Link>
              </div>
              <div className="dash-links">
                {sections.map((s) => (
                  <Link key={s.id} to={`/level/${l.id}/${s.id}`} className="chip">
                    <span className="jp">{s.jp}</span> {s.title}
                    <small>{getContent(l.id, s.id).length}</small>
                  </Link>
                ))}
              </div>
            </article>
          ))}
          <Link to="/real-life" className="card dash-card dash-real">
            <span className="feature-jp">日常</span>
            <div>
              <h3>Real-life Japan</h3>
              <p className="muted">Phrases for shops, trains, restaurants and offices.</p>
            </div>
          </Link>
        </div>
      </section>
    </>
  )
}

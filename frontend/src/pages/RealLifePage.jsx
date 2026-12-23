import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { realLife } from '../data'

export default function RealLifePage() {
  return (
    <>
      <PageHeader
        title="Real-life Japan"
        jp="日常会話"
        subtitle="Useful phrases for everyday situations in Japan."
        crumbs={[{ label: 'Real Life' }]}
      />
      <section className="section-tight">
        <div className="container grid grid-3">
          {realLife.map((r) => (
            <Link key={r.id} to={`/real-life/${r.id}`} className="card photo-card">
              <img src={r.image} alt="" loading="lazy" />
              <div className="photo-card-body">
                <span className="tag">{r.level}</span>
                <h3>{r.title}</h3>
                <p className="jp">{r.jp}</p>
                <p className="muted">{r.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { realLife } from '../data'
import NotFound from './NotFound'

export default function RealLifeDetailPage() {
  const { id } = useParams()
  const scene = realLife.find((r) => r.id === id)
  if (!scene) return <NotFound />

  return (
    <>
      <PageHeader
        title={scene.title}
        jp={scene.jp}
        subtitle={scene.summary}
        crumbs={[{ label: 'Real Life', to: '/real-life' }, { label: scene.title }]}
      />
      <section className="section-tight">
        <div className="container narrow stack">
          <img className="scene-image" src={scene.image} alt={scene.title} />
          <div className="card">
            <h2>Key phrases</h2>
            <ul className="examples">
              {scene.phrases.map((p) => (
                <li key={p.jp}>
                  <span className="jp phrase">{p.jp}</span>
                  <span className="muted">{p.reading}</span>
                  <span>{p.en}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="note">💡 {scene.tip}</p>
          <p><Link to="/real-life" className="card-link">← All scenes</Link></p>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { getContent, sections } from '../data'
import { useLevel } from '../hooks/useLevel'
import NotFound from './NotFound'

export default function LevelPage() {
  const { level } = useLevel()
  if (!level) return <NotFound />

  return (
    <>
      <PageHeader
        title={level.id === 'business' ? 'Business Japanese' : `JLPT ${level.name}`}
        subtitle={level.description}
        crumbs={[{ label: level.name }]}
        hue={level.hue}
        back="/dashboard"
      />
      <section className="section">
        <div className="container grid grid-2">
          {sections.map((s) => (
            <Link key={s.id} to={`/level/${level.id}/${s.id}`} className="card section-card" style={{ '--hue': level.hue }}>
              <span className="feature-jp">{s.jp}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <span className="muted">{getContent(level.id, s.id).length} items</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

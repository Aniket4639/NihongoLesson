import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SectionTabs from '../components/SectionTabs'
import { useLevel } from '../hooks/useLevel'
import NotFound from './NotFound'

export default function ReadingListPage() {
  const { level, items } = useLevel('reading')
  if (!level) return <NotFound />

  return (
    <>
      <PageHeader
        title="Reading"
        jp="読解"
        subtitle={`${level.name} · ${level.label}`}
        crumbs={[{ label: level.name, to: `/level/${level.id}` }, { label: 'Reading' }]}
        hue={level.hue}
      />
      <SectionTabs levelId={level.id} />
      <section className="section-tight">
        <div className="container grid grid-2">
          {items.map((r) => (
            <Link key={r.id} to={`/level/${level.id}/reading/${r.id}`} className="card reading-card">
              <h3 className="jp">{r.title}</h3>
              <p className="muted">{r.titleEn}</p>
              <p className="excerpt jp">{r.paragraphs[0].slice(0, 44)}…</p>
              <span className="card-link">Read →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

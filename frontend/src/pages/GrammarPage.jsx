import PageHeader from '../components/PageHeader'
import SectionTabs from '../components/SectionTabs'
import { useLevel } from '../hooks/useLevel'
import NotFound from './NotFound'

export default function GrammarPage() {
  const { level, items } = useLevel('grammar')
  if (!level) return <NotFound />

  return (
    <>
      <PageHeader
        title="Grammar"
        jp="文法"
        subtitle={`${level.name} · ${level.label}`}
        crumbs={[{ label: level.name, to: `/level/${level.id}` }, { label: 'Grammar' }]}
        hue={level.hue}
      />
      <SectionTabs levelId={level.id} />
      <section className="section-tight">
        <div className="container stack">
          {items.map((g) => (
            <article key={g.pattern} className="card grammar-card">
              <h2 className="grammar-pattern">{g.pattern}</h2>
              <p className="grammar-meaning">{g.meaning}</p>
              <p className="structure"><strong>Structure:</strong> {g.structure}</p>
              <ul className="examples">
                {g.examples.map((e) => (
                  <li key={e.jp}>
                    <span className="jp">{e.jp}</span>
                    <span className="muted">{e.en}</span>
                  </li>
                ))}
              </ul>
              <p className="note">💡 {g.note}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

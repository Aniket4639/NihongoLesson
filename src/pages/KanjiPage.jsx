import PageHeader from '../components/PageHeader'
import SectionTabs from '../components/SectionTabs'
import { useLevel } from '../hooks/useLevel'
import NotFound from './NotFound'

export default function KanjiPage() {
  const { level, items } = useLevel('kanji')
  if (!level) return <NotFound />

  return (
    <>
      <PageHeader
        title="Kanji"
        jp="漢字"
        subtitle={`${level.name} · ${level.label}`}
        crumbs={[{ label: level.name, to: `/level/${level.id}` }, { label: 'Kanji' }]}
        hue={level.hue}
      />
      <SectionTabs levelId={level.id} />
      <section className="section-tight">
        <div className="container grid grid-3">
          {items.map((k) => (
            <article key={k.char} className="card kanji-card">
              <div className="kanji-char">{k.char}</div>
              <p className="kanji-meaning">{k.meaning}</p>
              <dl className="readings">
                <dt>音</dt>
                <dd>{k.onyomi}</dd>
                <dt>訓</dt>
                <dd>{k.kunyomi}</dd>
              </dl>
              <p className="example">
                <span className="jp">{k.example.word}</span>
                <span className="muted"> {k.example.reading} — {k.example.meaning}</span>
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

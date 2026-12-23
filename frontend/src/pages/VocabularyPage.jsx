import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import SectionTabs from '../components/SectionTabs'
import { useLevel } from '../hooks/useLevel'
import NotFound from './NotFound'

export default function VocabularyPage() {
  const { level, items } = useLevel('vocabulary')
  const [query, setQuery] = useState('')
  if (!level) return <NotFound />

  const q = query.trim().toLowerCase()
  const filtered = items.filter(
    (v) => !q || v.word.includes(q) || v.reading.includes(q) || v.meaning.toLowerCase().includes(q),
  )

  return (
    <>
      <PageHeader
        title="Vocabulary"
        jp="語彙"
        subtitle={`${level.name} · ${level.label}`}
        crumbs={[{ label: level.name, to: `/level/${level.id}` }, { label: 'Vocabulary' }]}
        hue={level.hue}
      />
      <SectionTabs levelId={level.id} />
      <section className="section-tight">
        <div className="container">
          <input
            className="search"
            type="search"
            placeholder="Search word, reading or meaning…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search vocabulary"
          />
          <div className="grid grid-2">
            {filtered.map((v) => (
              <article key={v.word} className="card vocab-card">
                <div className="vocab-head">
                  <span className="vocab-word">{v.word}</span>
                  <span className="vocab-reading">{v.reading}</span>
                </div>
                <p className="vocab-meaning">{v.meaning}</p>
                <div className="example">
                  <p className="jp">{v.example}</p>
                  <p className="muted">{v.translation}</p>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && <p className="muted center">No words match “{query}”.</p>}
        </div>
      </section>
    </>
  )
}

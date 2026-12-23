import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { hiragana } from '../data/hiragana'
import { useLevel } from '../hooks/useLevel'
import NotFound from './NotFound'

function Quiz({ questions }) {
  const [picked, setPicked] = useState({})

  return (
    <div className="card quiz">
      <h2>Check your understanding</h2>
      {questions.map((q, qi) => (
        <div key={q.q} className="quiz-q">
          <p className="jp">{q.q}</p>
          <div className="options">
            {q.options.map((opt, oi) => {
              const chosen = picked[qi] === oi
              const state = chosen ? (oi === q.answer ? 'correct' : 'wrong') : ''
              return (
                <button key={opt} className={`option ${state}`} onClick={() => setPicked({ ...picked, [qi]: oi })}>
                  {opt}
                </button>
              )
            })}
          </div>
          {picked[qi] !== undefined && (
            <p className={picked[qi] === q.answer ? 'result ok' : 'result ng'}>
              {picked[qi] === q.answer ? '✓ Correct!' : '✗ Not quite — try again.'}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

export default function ReadingPage() {
  const { readingId } = useParams()
  const { level, items } = useLevel('reading')
  const [showTranslation, setShowTranslation] = useState(false)
  const [showHiragana, setShowHiragana] = useState(false)
  const passage = items?.find((r) => r.id === readingId)
  if (!level || !passage) return <NotFound />

  return (
    <>
      <PageHeader
        title={passage.title}
        subtitle={passage.titleEn}
        crumbs={[
          { label: level.name, to: `/level/${level.id}` },
          { label: 'Reading', to: `/level/${level.id}/reading` },
          { label: passage.titleEn },
        ]}
        hue={level.hue}
      />
      <section className="section-tight">
        <div className="container narrow stack">
          <article key={showHiragana ? 'hira' : 'kanji'} className={`card passage ${showHiragana ? 'flash' : ''}`}>
            {(showHiragana ? hiragana[passage.id] : passage.paragraphs).map((p) => (
              <p key={p} className="jp passage-text">{p}</p>
            ))}
          </article>
          <div className="button-row">
            <button className={`btn ${showHiragana ? 'btn-primary' : 'btn-outline'}`} onClick={() => setShowHiragana(!showHiragana)}>
              {showHiragana ? 'Show original (漢字)' : 'Show hiragana (ひらがな)'}
            </button>
            <button className="btn btn-outline" onClick={() => setShowTranslation(!showTranslation)}>
              {showTranslation ? 'Hide translation' : 'Show translation'}
            </button>
          </div>
          {showTranslation && (
            <article className="card translation">
              {passage.translation.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </article>
          )}
          <Quiz key={passage.id} questions={passage.questions} />
          <p><Link to={`/level/${level.id}/reading`} className="card-link">← All passages</Link></p>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { levels } from '../data'

const scripts = [
  { name: 'Hiragana', jp: 'ひらがな', text: '46 basic characters for native words and grammar. Learn these first.' },
  { name: 'Katakana', jp: 'カタカナ', text: '46 characters mostly for foreign words, like コーヒー (coffee).' },
  { name: 'Kanji', jp: '漢字', text: 'Characters borrowed from Chinese. Each has a meaning and one or more readings.' },
]

const jlpt = [
  { id: 'N5', text: 'Basic phrases, simple sentences, around 100 kanji.' },
  { id: 'N4', text: 'Everyday conversation and simple texts.' },
  { id: 'N3', text: 'A bridge to natural, everyday Japanese.' },
  { id: 'N2', text: 'News, work and more abstract topics.' },
  { id: 'N1', text: 'Complex, formal and nuanced Japanese.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About" jp="について" subtitle="The developer and Nihongo Lesson." back="/" />

      <section className="section-tight">
        <div className="container stack">
          <article className="card dev-card">
            <div className="avatar" aria-hidden="true">KA</div>
            <div>
              <p className="tag">Developer</p>
              <h2>Kumar Aniket</h2>
              <p className="muted">
                Built and maintained Nihongo Lesson — a simple, readable place to study Japanese
                from JLPT N5 to Business level.
              </p>
            </div>
          </article>

          <article className="card">
            <h2>Nihongo Lesson 日本語 <span className="muted">— the Japanese language</span></h2>
            <p>
              日本語 (<em>nihongo</em>) is
              spoken by about 125 million people, mainly in Japan, and uses three writing systems
              together:
            </p>
            <div className="grid grid-3">
              {scripts.map((s) => (
                <div key={s.name} className="example">
                  <p className="jp big-script">{s.jp}</p>
                  <strong>{s.name}</strong>
                  <p className="muted">{s.text}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card">
            <h2>JLPT levels</h2>
            <p>
              The Japanese-Language Proficiency Test has five levels. N5 is the easiest and N1 the
              hardest. This site also adds a Business level for the workplace.
            </p>
            <ul className="examples">
              {jlpt.map((j) => (
                <li key={j.id}>
                  <Link to={`/level/${j.id.toLowerCase()}`}><strong>{j.id}</strong></Link>
                  <span className="muted">{j.text}</span>
                </li>
              ))}
              <li>
                <Link to="/level/business"><strong>Business</strong></Link>
                <span className="muted">Keigo, emails and meetings.</span>
              </li>
            </ul>
            <p className="muted">{levels.length} levels available on this site.</p>
          </article>
        </div>
      </section>
    </>
  )
}

import { Link, useOutletContext } from 'react-router-dom'
import { levels, realLife, sections } from '../data'

const gallery = [
  { src: '/images/shibuya.jpg', alt: 'Shibuya crossing at night', caption: 'Shibuya' },
  { src: '/images/akihabara.jpg', alt: 'Neon streets of Akihabara', caption: 'Akihabara' },
  { src: '/images/shinjuku.jpg', alt: 'Shinjuku skyline lit up at night', caption: 'Shinjuku' },
  { src: '/images/lantern.jpg', alt: 'Red lantern in a Tokyo alley', caption: 'Back alleys' },
]

export default function Home() {
  const { user } = useOutletContext()
  return (
    <>
      <section className="hero" style={{ backgroundImage: 'url(/images/tokyo-tower.jpg)' }}>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="hero-kicker">{user ? `Welcome back, ${user.label}` : '日本語を学ぼう'}</p>
          <h1>Learn Japanese,<br />one step at a time.</h1>
          <p className="hero-text">
            Vocabulary, grammar, kanji and reading for every JLPT level — plus the Japanese you
            will actually hear in Tokyo.
          </p>
          <div className="hero-actions">
            <Link to={user ? '/dashboard' : '/level/n5'} className="btn btn-primary">
              {user ? 'My dashboard' : 'Start with N5'}
            </Link>
            <Link to="/real-life" className="btn btn-ghost">Real-life Japanese</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Choose your level</h2>
          <p className="section-sub">From first hiragana to the boardroom.</p>
          <div className="grid grid-3">
            {levels.map((l) => (
              <Link key={l.id} to={`/level/${l.id}`} className="card level-card" style={{ '--hue': l.hue }}>
                <span className="level-badge">{l.name}</span>
                <h3>{l.label}</h3>
                <p>{l.description}</p>
                <span className="card-link">Open →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">What you will study</h2>
          <div className="grid grid-4">
            {sections.map((s) => (
              <div key={s.id} className="card feature">
                <span className="feature-jp">{s.jp}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Japanese in real life</h2>
          <p className="section-sub">Phrases from shops, stations and offices.</p>
          <div className="grid grid-3">
            {realLife.slice(0, 3).map((r) => (
              <Link key={r.id} to={`/real-life/${r.id}`} className="card photo-card">
                <img src={r.image} alt="" loading="lazy" />
                <div className="photo-card-body">
                  <span className="tag">{r.level}</span>
                  <h3>{r.title}</h3>
                  <p className="jp">{r.jp}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="center"><Link to="/real-life" className="btn btn-outline">See all scenes</Link></p>
        </div>
      </section>

      <section className="gallery" aria-label="Photos of Tokyo">
        {gallery.map((g) => (
          <figure key={g.src}>
            <img src={g.src} alt={g.alt} loading="lazy" />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </section>
    </>
  )
}

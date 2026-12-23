import { Link } from 'react-router-dom'

// crumbs: [{ label, to? }] — the last crumb is the current page.
// The Back button goes to the nearest parent crumb (or `back` if given).
export default function PageHeader({ title, jp, subtitle, crumbs = [], hue, back }) {
  const parent = [...crumbs].reverse().find((c) => c.to)
  const backTo = back ?? parent?.to ?? '/'
  const backLabel = back ? 'Back' : parent?.label ?? 'Home'

  return (
    <section className="page-header" style={hue !== undefined ? { '--hue': hue } : undefined}>
      <div className="container">
        <Link to={backTo} className="back-btn">← {backLabel}</Link>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <span className="crumb-sep">/</span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
            </span>
          ))}
        </nav>
        <h1>
          {title} {jp && <span className="title-jp">{jp}</span>}
        </h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
    </section>
  )
}

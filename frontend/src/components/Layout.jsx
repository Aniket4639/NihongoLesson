import AuthButton from './AuthButton'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { levels } from '../data'

const tabs = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/dashboard', label: 'Dashboard', icon: '📚' },
  { to: '/real-life', label: 'Real Life', icon: '🗼' },
  { to: '/about', label: 'About', icon: '👤' },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function Layout() {
  const { pathname } = useLocation()
  const [user, setUser] = useState(() => {
    const label = sessionStorage.getItem('nihongo.displayName')
    return label ? { label } : null
  })

  function changeUser(nextUser) {
    // Display state only. API authorization belongs to the server.
    if (nextUser) sessionStorage.setItem('nihongo.displayName', nextUser.label)
    else sessionStorage.removeItem('nihongo.displayName')
    setUser(nextUser)
  }

  const overHero = pathname === '/'

  return (
    <>
      <ScrollToTop />
      <header className={`navbar ${overHero ? 'navbar-hero' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="brand">
            <span className="brand-dot" />
            Nihongo Lesson <span className="brand-jp">日本語</span>
          </Link>
          <nav className="nav-links">
            {levels.map((l) => (
              <NavLink key={l.id} to={`/level/${l.id}`}>
                {l.name}
              </NavLink>
            ))}
            <NavLink to="/real-life">Real Life</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
          <AuthButton user={user} onUserChange={changeUser} />
        </div>
      </header>
      <main>
        <Outlet context={{ user }} />
      </main>
      <footer className="footer">
        <div className="container">
          <p className="footer-jp">一期一会</p>
          <p>Nihongo Lesson — a free Japanese learning site, from N5 to Business.</p>
          <p className="muted">
            Developed by <Link to="/about" className="footer-link">Kumar Aniket</Link> · Photos: Unsplash
          </p>
        </div>
      </footer>
      <nav className="bottom-nav" aria-label="Main">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.to === '/'}>
            <span className="tab-icon" aria-hidden="true">{t.icon}</span>
            {t.label}
          </NavLink>
        ))}
      </nav>
    </>
  )
}

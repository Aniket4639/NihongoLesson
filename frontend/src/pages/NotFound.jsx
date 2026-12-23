import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container center">
        <p className="big-jp">迷子</p>
        <h1>Page not found</h1>
        <p className="muted">That page doesn't exist — let's get you back on track.</p>
        <p><Link to="/" className="btn btn-primary">Back to home</Link></p>
      </div>
    </section>
  )
}

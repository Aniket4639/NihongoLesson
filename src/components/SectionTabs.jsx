import { NavLink } from 'react-router-dom'
import { sections } from '../data'

export default function SectionTabs({ levelId }) {
  return (
    <div className="container">
      <div className="tabs">
        {sections.map((s) => (
          <NavLink key={s.id} to={`/level/${levelId}/${s.id}`}>
            {s.title} <span className="tab-jp">{s.jp}</span>
          </NavLink>
        ))}
      </div>
    </div>
  )
}

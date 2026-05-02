import { NavLink } from 'react-router-dom'
import { BarChart3, Clock3, Home } from 'lucide-react'

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/timeline', label: 'Timeline', icon: Clock3 },
  { to: '/stats', label: 'Stats', icon: BarChart3 }
]

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <NavLink to="/" className="text-2xl font-extrabold tracking-tight text-ink">
          Keen<span className="text-keeper">Keeper</span>
        </NavLink>
        <div className="flex items-center gap-2 sm:gap-4">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-1 rounded px-2 py-2 text-sm font-semibold transition sm:px-3 ${
                  isActive ? 'bg-keeper text-white' : 'text-muted hover:bg-slate-100'
                }`
              }
            >
              <Icon size={17} />
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

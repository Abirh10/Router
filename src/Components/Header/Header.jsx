import { Link, NavLink } from 'react-router'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/github', label: 'Github' },
]

const navClass = ({ isActive }) =>
  `relative py-1 text-sm transition-colors duration-200
   after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-signal
   after:transition-[width] after:duration-300
   ${isActive
     ? 'text-ink after:w-full'
     : 'text-muted hover:text-ink after:w-0 hover:after:w-full'}`

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 lg:px-8">

        <Link
          to="/"
          className="font-display text-[17px] font-extrabold tracking-[-0.04em] text-ink"
        >
          alexharkness<span className="text-signal">.</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={navClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/about"
            className="hidden rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-ink/5 sm:block"
          >
            Log in
          </Link>
          <Link
            to="/contact"
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-panel transition-colors hover:bg-signal"
          >
            Get started
          </Link>
        </div>

      </nav>
    </header>
  )
}
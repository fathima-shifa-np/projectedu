
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  GraduationCap,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/', end: true },
    { name: 'About', path: '/about' },
  ]

  const closeMenu = () => setMenuOpen(false)

  const linkStyle = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? 'text-[#3157D5]'
        : 'text-slate-600 hover:text-[#3157D5]'
    }`

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="flex h-[76px] items-center justify-between">

          {/* LOGO */}

          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101B3B] text-white">
              <GraduationCap size={25} strokeWidth={1.8} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#101B3B] sm:text-xl">
                Edu<span className="text-[#3157D5]">Navigator</span>
              </h1>

              <p className="mt-0.5 text-[9px] font-semibold tracking-[0.18em] text-slate-500">
                EXPLORE YOUR FUTURE
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <div className="hidden items-center gap-9 md:flex">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.end}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <div className="h-6 w-px bg-slate-200" />

            <Link
              to="/login"
              className="text-sm font-semibold text-slate-700 transition hover:text-[#3157D5]"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3157D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2648B8]"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>

          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#101B3B] transition hover:bg-slate-50 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}

        {menuOpen && (
          <div className="border-t border-slate-200 py-5 md:hidden">

            <div className="flex flex-col gap-5">

              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.end}
                  onClick={closeMenu}
                  className={linkStyle}
                >
                  {link.name}
                </NavLink>
              ))}

              <div className="h-px w-full bg-slate-200" />

              <Link
                to="/login"
                onClick={closeMenu}
                className="text-sm font-semibold text-slate-700 transition hover:text-[#3157D5]"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3157D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2648B8]"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>

            </div>
          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar
import { useState } from "react"
import { Link, NavLink } from "react-router-dom"

const links = [
  { to: "/", label: "Home" },
  { to: "/fleet", label: "Fleet" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm tracking-wide transition-colors ${
      isActive ? "text-gold-400" : "text-night-100 hover:text-gold-300"
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-night-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/40 font-display text-lg font-bold text-gold-400">
            IW
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-white">
              Izzy Way
            </span>
            <span className="block text-[0.65rem] uppercase tracking-[0.25em] text-gold-400">
              Elite Car Rental
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/booking"
            className="rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-night-950 transition hover:bg-gold-400"
          >
            Book Now
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
            {open ? (
              <path d="M4 4l12 12M16 4L4 16" strokeLinecap="round" />
            ) : (
              <path d="M3 5h14M3 10h14M3 15h14" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-3 pt-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={linkClass}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-gold-500 px-5 py-2 text-center text-sm font-semibold text-night-950"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

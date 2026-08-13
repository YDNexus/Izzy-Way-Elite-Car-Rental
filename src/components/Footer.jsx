import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-night-900/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/40 font-display text-lg font-bold text-gold-400">
              IW
            </span>
            <span className="font-display text-lg font-semibold text-white">
              Izzy Way Elite Car Rental
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-night-300">
            Premium luxury and exotic car rentals. Drive the extraordinary —
            white-glove service, immaculate vehicles, and unforgettable journeys.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-night-200">
            <li><Link className="hover:text-gold-300" to="/fleet">Our Fleet</Link></li>
            <li><Link className="hover:text-gold-300" to="/booking">Book a Vehicle</Link></li>
            <li><Link className="hover:text-gold-300" to="/about">About Us</Link></li>
            <li><Link className="hover:text-gold-300" to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-night-200">
            <li>reservations@izzywayelite.com</li>
            <li>(555) 013-7788</li>
            <li>Open daily · 8am – 10pm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-night-400">
        © {new Date().getFullYear()} Izzy Way Elite Car Rental. All rights reserved.
      </div>
    </footer>
  )
}

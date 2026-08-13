import { Link } from "react-router-dom"
import { FLEET } from "../data/fleet"
import VehicleCard from "../components/VehicleCard"

const perks = [
  {
    title: "White-Glove Delivery",
    body: "We deliver your vehicle anywhere in the metro area — home, hotel, or airport tarmac — detailed and fueled.",
    icon: (
      <path d="M12 2l2.4 5.3L20 8l-4 4 1 5.7L12 15l-5 2.7 1-5.7-4-4 5.6-.7L12 2z" />
    ),
  },
  {
    title: "Fully Insured Fleet",
    body: "Every rental includes comprehensive coverage options so you can focus on the drive, not the paperwork.",
    icon: (
      <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
    ),
  },
  {
    title: "24/7 Concierge",
    body: "Route planning, dinner reservations, roadside support — one call and our team handles it, day or night.",
    icon: (
      <path d="M4 12a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-2v-6h3M4 12v5a2 2 0 0 0 2 2h2v-6H5" />
    ),
  },
  {
    title: "No Hidden Fees",
    body: "Transparent daily rates with generous mileage. The price you see is the price you pay.",
    icon: (
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 14l-4-4 1.4-1.4L10 13.2l6.6-6.6L18 8l-8 8z" />
    ),
  },
]

const steps = [
  { n: "01", title: "Choose Your Car", body: "Browse our curated fleet of exotics, luxury sedans, SUVs, and convertibles." },
  { n: "02", title: "Reserve Online", body: "Pick your dates and submit a reservation request in under two minutes." },
  { n: "03", title: "Drive Elite", body: "We confirm, deliver, and hand you the keys. The road is yours." },
]

export default function Home() {
  const featured = FLEET.slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(227,171,70,0.14),transparent_55%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 md:py-36 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
            Luxury · Exotic · Unforgettable
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
            Drive the <span className="italic text-gold-400">Extraordinary</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-night-200 sm:text-lg">
            Izzy Way Elite puts you behind the wheel of the world's finest
            automobiles — delivered to your door with white-glove service.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/fleet"
              className="rounded-full bg-gold-500 px-8 py-3 text-sm font-semibold text-night-950 transition hover:bg-gold-400"
            >
              Explore the Fleet
            </Link>
            <Link
              to="/booking"
              className="rounded-full border border-white/15 px-8 py-3 text-sm font-semibold text-white transition hover:border-gold-400/60 hover:text-gold-300"
            >
              Book Now
            </Link>
          </div>

          <dl className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {[
              ["25+", "Elite Vehicles"],
              ["1,200+", "Happy Drivers"],
              ["4.9★", "Average Rating"],
            ].map(([stat, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-2xl font-semibold text-gold-400 sm:text-3xl">
                  {stat}
                </dd>
                <dd className="mt-1 text-xs uppercase tracking-wider text-night-300">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured fleet */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              The Collection
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Featured Vehicles
            </h2>
          </div>
          <Link
            to="/fleet"
            className="hidden text-sm font-medium text-gold-300 hover:text-gold-200 sm:block"
          >
            View full fleet →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link to="/fleet" className="text-sm font-medium text-gold-300">
            View full fleet →
          </Link>
        </div>
      </section>

      {/* Perks */}
      <section className="border-y border-white/5 bg-night-900/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              The Izzy Way Difference
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              More than a rental — an experience
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (
              <div key={p.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-500/10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="#e3ab46"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  >
                    {p.icon}
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-night-300">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
            Simple Process
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            How It Works
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-white/5 bg-night-900/60 p-8 text-center"
            >
              <span className="font-display text-4xl font-semibold text-gold-400/40">
                {s.n}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-night-300">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-gold-400/20 bg-gradient-to-br from-gold-500/15 via-night-900 to-night-950 px-8 py-16 text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Your dream car is waiting
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-night-200">
            Reserve today and experience the Izzy Way — where every mile is elite.
          </p>
          <Link
            to="/booking"
            className="mt-8 inline-block rounded-full bg-gold-500 px-10 py-3 text-sm font-semibold text-night-950 transition hover:bg-gold-400"
          >
            Start Your Reservation
          </Link>
        </div>
      </section>
    </>
  )
}

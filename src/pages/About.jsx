const values = [
  {
    title: "Uncompromising Quality",
    body: "Every vehicle in our fleet is inspected, detailed, and maintained to factory-fresh standards before each rental.",
  },
  {
    title: "Personal Service",
    body: "You're never a booking number. Our concierge team knows every client by name and tailors each experience.",
  },
  {
    title: "Trust & Transparency",
    body: "Clear pricing, honest policies, and comprehensive insurance — the way luxury service should be.",
  },
]

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
          Our Story
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
          About Izzy Way Elite
        </h1>
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-night-200 leading-relaxed">
            <p>
              Izzy Way Elite Car Rental was born from a simple belief: the car
              you drive should make the journey as memorable as the
              destination. What began as a passion for exceptional automobiles
              has grown into a curated fleet of the world's most coveted
              exotics, luxury sedans, SUVs, and convertibles.
            </p>
            <p>
              Whether it's a milestone celebration, a business trip that
              demands presence, a weekend escape along the coast, or simply the
              drive you've always promised yourself — we make it effortless.
              Every rental comes with white-glove delivery, transparent
              pricing, and a concierge team on call around the clock.
            </p>
            <p>
              We don't just rent cars. We hand you the keys to an experience —
              the Izzy Way.
            </p>
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2">
            {[
              ["25+", "Elite vehicles in the fleet"],
              ["1,200+", "Journeys delivered"],
              ["4.9★", "Average client rating"],
              ["24/7", "Concierge availability"],
            ].map(([stat, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/5 bg-night-900/60 p-6"
              >
                <p className="font-display text-3xl font-semibold text-gold-400">
                  {stat}
                </p>
                <p className="mt-2 text-sm text-night-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-night-900/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-white">
            What We Stand For
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-white/5 bg-night-950/60 p-8"
              >
                <h3 className="font-display text-xl font-semibold text-gold-300">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-night-300">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import { useState } from "react"
import { CATEGORIES, FLEET } from "../data/fleet"
import VehicleCard from "../components/VehicleCard"

export default function Fleet() {
  const [category, setCategory] = useState("All")

  const vehicles =
    category === "All" ? FLEET : FLEET.filter((v) => v.category === category)

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
        The Collection
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
        Our Fleet
      </h1>
      <p className="mt-4 max-w-2xl text-night-200">
        Hand-selected, meticulously maintained, and always showroom-ready.
        Choose your category and find the machine that moves you.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              category === c
                ? "bg-gold-500 text-night-950"
                : "border border-white/10 text-night-200 hover:border-gold-400/50 hover:text-gold-300"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((v) => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>
    </section>
  )
}

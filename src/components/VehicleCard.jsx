import { Link } from "react-router-dom"
import CarIllustration from "./CarIllustration"

export default function VehicleCard({ vehicle }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-night-900/60 transition hover:border-gold-400/40 hover:shadow-lg hover:shadow-gold-500/5">
      <div
        className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${vehicle.gradient}`}
      >
        <CarIllustration
          accent={vehicle.accent}
          className="w-64 transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-night-950/70 px-3 py-1 text-xs font-medium tracking-wide text-gold-300 backdrop-blur">
          {vehicle.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-white">
          {vehicle.name}
        </h3>

        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-night-300">
          <span>{vehicle.horsepower} hp</span>
          <span>0–60 in {vehicle.zeroToSixty}</span>
          <span>{vehicle.seats} seats</span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-6">
          <p>
            <span className="font-display text-2xl font-semibold text-gold-400">
              ${vehicle.pricePerDay.toLocaleString()}
            </span>
            <span className="text-sm text-night-300"> / day</span>
          </p>
          <Link
            to={`/booking?vehicle=${vehicle.id}`}
            className="rounded-full border border-gold-400/50 px-4 py-1.5 text-sm font-medium text-gold-300 transition hover:bg-gold-500 hover:text-night-950"
          >
            Reserve
          </Link>
        </div>
      </div>
    </div>
  )
}

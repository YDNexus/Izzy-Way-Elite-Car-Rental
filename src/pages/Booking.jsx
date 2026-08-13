import { useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { FLEET, getVehicle } from "../data/fleet"
import CarIllustration from "../components/CarIllustration"

const inputClass =
  "w-full rounded-xl border border-white/10 bg-night-900/80 px-4 py-3 text-sm text-white placeholder:text-night-400 focus:border-gold-400/60 focus:outline-none focus:ring-1 focus:ring-gold-400/40"

export default function Booking() {
  const [searchParams] = useSearchParams()
  const preselected = searchParams.get("vehicle")

  const [form, setForm] = useState({
    vehicle: getVehicle(preselected) ? preselected : "",
    pickupDate: "",
    returnDate: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const selected = getVehicle(form.vehicle)

  const days = useMemo(() => {
    if (!form.pickupDate || !form.returnDate) return 0
    const diff =
      (new Date(form.returnDate) - new Date(form.pickupDate)) / 86400000
    return diff > 0 ? Math.ceil(diff) : 0
  }, [form.pickupDate, form.returnDate])

  const total = selected && days > 0 ? selected.pricePerDay * days : 0

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.vehicle || !form.pickupDate || !form.returnDate || !form.name || !form.email) {
      setError("Please fill in all required fields.")
      return
    }
    if (days <= 0) {
      setError("Return date must be after the pickup date.")
      return
    }
    setError("")
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/40 bg-gold-500/10">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="#e3ab46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </span>
        <h1 className="mt-6 font-display text-3xl font-semibold text-white sm:text-4xl">
          Reservation Request Received
        </h1>
        <p className="mt-4 text-night-200">
          Thank you, {form.name.split(" ")[0]}. Our concierge team will confirm
          your {selected?.name} reservation at {form.email} within the hour.
        </p>
        <div className="mt-8 rounded-2xl border border-white/10 bg-night-900/60 p-6 text-left text-sm">
          <div className="flex justify-between py-1">
            <span className="text-night-300">Vehicle</span>
            <span className="text-white">{selected?.name}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-night-300">Dates</span>
            <span className="text-white">
              {form.pickupDate} → {form.returnDate} ({days} {days === 1 ? "day" : "days"})
            </span>
          </div>
          <div className="mt-2 flex justify-between border-t border-white/10 pt-3">
            <span className="text-night-300">Estimated total</span>
            <span className="font-display text-lg font-semibold text-gold-400">
              ${total.toLocaleString()}
            </span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
        Reservations
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
        Book Your Drive
      </h1>
      <p className="mt-4 max-w-2xl text-night-200">
        Tell us what you'd like to drive and when. Our concierge team confirms
        every reservation personally.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-5">
        <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-3" noValidate>
          <div>
            <label htmlFor="vehicle" className="mb-2 block text-sm font-medium text-night-100">
              Vehicle <span className="text-gold-400">*</span>
            </label>
            <select
              id="vehicle"
              value={form.vehicle}
              onChange={update("vehicle")}
              className={inputClass}
              required
            >
              <option value="">Select a vehicle…</option>
              {FLEET.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} — ${v.pricePerDay.toLocaleString()}/day
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="pickupDate" className="mb-2 block text-sm font-medium text-night-100">
                Pickup date <span className="text-gold-400">*</span>
              </label>
              <input
                id="pickupDate"
                type="date"
                value={form.pickupDate}
                onChange={update("pickupDate")}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="returnDate" className="mb-2 block text-sm font-medium text-night-100">
                Return date <span className="text-gold-400">*</span>
              </label>
              <input
                id="returnDate"
                type="date"
                value={form.returnDate}
                onChange={update("returnDate")}
                className={inputClass}
                required
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-night-100">
                Full name <span className="text-gold-400">*</span>
              </label>
              <input
                id="name"
                type="text"
                placeholder="Jordan Smith"
                value={form.name}
                onChange={update("name")}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-night-100">
                Email <span className="text-gold-400">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={update("email")}
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-night-100">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="(555) 000-0000"
              value={form.phone}
              onChange={update("phone")}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="notes" className="mb-2 block text-sm font-medium text-night-100">
              Special requests
            </label>
            <textarea
              id="notes"
              rows="4"
              placeholder="Airport delivery, special occasion, chauffeur service…"
              value={form.notes}
              onChange={update("notes")}
              className={inputClass}
            />
          </div>

          {error && (
            <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-gold-500 px-8 py-3.5 text-sm font-semibold text-night-950 transition hover:bg-gold-400 sm:w-auto"
          >
            Request Reservation
          </button>
        </form>

        <aside className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-white/10 bg-night-900/60 p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              Reservation Summary
            </h2>
            {selected ? (
              <>
                <div
                  className={`mt-4 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br ${selected.gradient}`}
                >
                  <CarIllustration accent={selected.accent} className="w-48" />
                </div>
                <p className="mt-4 font-display text-xl font-semibold text-white">
                  {selected.name}
                </p>
                <p className="text-sm text-night-300">{selected.category}</p>
                <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-night-300">Daily rate</dt>
                    <dd className="text-white">
                      ${selected.pricePerDay.toLocaleString()}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-night-300">Days</dt>
                    <dd className="text-white">{days || "—"}</dd>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2">
                    <dt className="text-night-300">Estimated total</dt>
                    <dd className="font-display text-lg font-semibold text-gold-400">
                      {total ? `$${total.toLocaleString()}` : "—"}
                    </dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="mt-4 text-sm text-night-300">
                Select a vehicle to see pricing and your estimated total.
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}

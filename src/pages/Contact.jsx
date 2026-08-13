import { useState } from "react"

const inputClass =
  "w-full rounded-xl border border-white/10 bg-night-900/80 px-4 py-3 text-sm text-white placeholder:text-night-400 focus:border-gold-400/60 focus:outline-none focus:ring-1 focus:ring-gold-400/40"

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email && form.message) setSubmitted(true)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
        Get in Touch
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
        Contact Us
      </h1>
      <p className="mt-4 max-w-2xl text-night-200">
        Questions about a vehicle, corporate accounts, or special events? Our
        team responds within the hour during business hours.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {submitted ? (
            <div className="rounded-2xl border border-gold-400/30 bg-gold-500/10 p-8">
              <h2 className="font-display text-2xl font-semibold text-white">
                Message sent
              </h2>
              <p className="mt-3 text-night-200">
                Thank you, {form.name.split(" ")[0]}. We'll reply to{" "}
                {form.email} shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-night-100">
                    Name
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
                    Email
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
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-night-100">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="6"
                  placeholder="How can we help?"
                  value={form.message}
                  onChange={update("message")}
                  className={inputClass}
                  required
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-gold-500 px-8 py-3.5 text-sm font-semibold text-night-950 transition hover:bg-gold-400"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="space-y-4 lg:col-span-2">
          {[
            ["Reservations", "reservations@izzywayelite.com"],
            ["Phone", "(555) 013-7788"],
            ["Hours", "Open daily · 8am – 10pm"],
            ["Delivery", "Metro-wide delivery & airport handoff available"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-white/5 bg-night-900/60 p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                {label}
              </p>
              <p className="mt-2 text-sm text-night-100">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

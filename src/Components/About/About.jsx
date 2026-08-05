import { useState } from 'react'

const DETAILS = [
  {
    label: 'Office',
    value: 'Acme Inc, Street, State, Postal Code',
    path: 'M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
  },
  {
    label: 'Phone',
    value: '+44 1234 567890',
    path: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
  },
  {
    label: 'Email',
    value: 'info@acme.org',
    path: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
]

const FIELDS = [
  { id: 'name', label: 'Full name', type: 'text', placeholder: 'Ada Lovelace' },
  { id: 'email', label: 'Email', type: 'email', placeholder: 'ada@example.com' },
  { id: 'tel', label: 'Telephone', type: 'tel', placeholder: '+44 1234 567890' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', tel: '' })
  const [sent, setSent] = useState(false)

  const update = (id) => (e) => setForm({ ...form, [id]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
      <div className="overflow-hidden rounded-2xl border border-rule bg-panel">
        <div className="grid md:grid-cols-2">

          {/* left: details */}
          <div className="border-b border-rule p-10 md:border-b-0 md:border-r lg:p-12">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Contact
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.05]">
              Get in touch
            </h1>
            <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-ink-soft">
              Fill in the form and we'll get back to you within one working day.
            </p>

            <ul className="mt-10 space-y-6">
              {DETAILS.map(({ label, value, path }) => (
                <li key={label} className="flex items-start gap-4">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-signal"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d={path} />
                  </svg>
                  <div>
                    <div className="text-xs uppercase tracking-[0.14em] text-muted">
                      {label}
                    </div>
                    <div className="mt-0.5 text-[15px] text-ink">{value}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* right: form */}
          <form onSubmit={submit} className="flex flex-col justify-center gap-5 p-10 lg:p-12">
            {FIELDS.map(({ id, label, type, placeholder }) => (
              <div key={id}>
                <label
                  htmlFor={id}
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-muted"
                >
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  placeholder={placeholder}
                  value={form[id]}
                  onChange={update(id)}
                  className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-[16px] text-ink
                             outline-none transition-colors placeholder:text-rule
                             focus:border-signal"
                />
              </div>
            ))}

            <button
              type="submit"
              className="mt-3 self-start rounded-full bg-ink px-7 py-3 text-sm font-medium text-panel transition-colors hover:bg-signal"
            >
              {sent ? 'Thanks — we’ll be in touch' : 'Send message'}
            </button>
          </form>

        </div>
      </div>
    </section>
  )
}
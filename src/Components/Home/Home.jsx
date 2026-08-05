import { Link } from 'react-router'

const STATS = [
  { value: '40k+', label: 'Active teams' },
  { value: '99.9%', label: 'Uptime' },
  { value: '12ms', label: 'Median latency' },
]

export default function Home() {
  return (
    <>
      {/* hero */}
      <section className="mx-auto max-w-6xl px-5 pt-20 pb-24 lg:px-8 lg:pt-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-panel px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              Version 2.0 is out
            </span>

            <h1 className="mt-6 font-display text-[clamp(2.75rem,7vw,4.5rem)] font-extrabold leading-[0.95]">
              Work from
              <br />
              anywhere,
              <br />
              <span className="text-signal">together.</span>
            </h1>

            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-soft">
              One workspace for distributed teams. Ship faster without the
              endless thread of status updates.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-panel transition-colors hover:bg-signal"
              >
                Download now
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link
                to="/about"
                className="rounded-full border border-rule px-6 py-3 text-sm text-ink transition-colors hover:bg-ink/5"
              >
                See how it works
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-panel" />
            <img
              src="https://i.ibb.co/5BCcDYB/Remote2.png"
              alt="Product interface"
              className="w-full"
            />
          </div>

        </div>
      </section>

      {/* stats strip */}
      <section className="border-y border-rule bg-panel">
        <div className="mx-auto grid max-w-6xl divide-y divide-rule px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="py-10 text-center">
              <div className="font-display text-4xl font-extrabold tracking-[-0.04em]">
                {value}
              </div>
              <div className="mt-1 text-sm text-muted">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* closer */}
      <section className="mx-auto max-w-6xl px-5 py-24 text-center lg:px-8">
        <h2 className="mx-auto max-w-2xl font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-[1.05]">
          Built for the way teams actually work
        </h2>
        <img
          src="https://i.ibb.co/2M7rtLk/Remote1.png"
          alt="Team collaboration"
          className="mx-auto mt-14 w-full max-w-md"
        />
      </section>
    </>
  )
}
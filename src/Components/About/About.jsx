import React from 'react'
export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

        <div className="order-2 lg:order-1">
          <div className="rounded-2xl border border-rule bg-panel p-8">
            <img
              src="https://tailus.io/sources/blocks/left-image/preview/images/startup.png"
              alt="Team at work"
              className="w-full"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            About us
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.25rem)] font-extrabold leading-[1.02]">
            Built by developers who got tired of the alternatives
          </h1>

          <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-ink-soft">
            <p>
              We started in 2021 with a simple frustration: every tool we tried
              solved one problem and created two more. So we built the thing we
              wanted to use ourselves.
            </p>
            <p>
              Today we're a team of fourteen spread across nine time zones, which
              means we're our own hardest customer. If something doesn't work
              asynchronously, we feel it before you do.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-rule pt-8">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-muted">Founded</dt>
              <dd className="mt-1 font-display text-2xl font-bold">2021</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-muted">Team size</dt>
              <dd className="mt-1 font-display text-2xl font-bold">14</dd>
            </div>
          </dl>
        </div>

      </div>
    </section>
  )
}
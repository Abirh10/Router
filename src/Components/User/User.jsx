import { useParams, Link } from 'react-router'

function User() {
  const { userId } = useParams()

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
        Profile
      </p>

      <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-[1]">
        {userId}
      </h1>

      <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-soft">
        This value comes from the URL, not from state. Change the address bar to{' '}
        <code className="rounded bg-ink/5 px-1.5 py-0.5 text-[14px]">/user/anything</code>{' '}
        and the heading follows.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-signal"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        Back home
      </Link>
    </section>
  )
}

export default User
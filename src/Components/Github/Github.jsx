import { useLoaderData } from 'react-router'

function Github() {
  const data = useLoaderData()

  const stats = [
    { value: data.followers, label: 'Followers' },
    { value: data.following, label: 'Following' },
    { value: data.public_repos, label: 'Repositories' },
  ]

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-rule bg-panel">

        <div className="flex items-center gap-5 border-b border-rule p-8">
          <img
            src={data.avatar_url}
            alt={`${data.login} avatar`}
            className="h-16 w-16 rounded-full ring-1 ring-rule"
          />
          <div className="min-w-0">
            <h1 className="truncate font-display text-2xl font-extrabold">
              {data.name || data.login}
            </h1>
            <a
              href={data.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-muted transition-colors hover:text-signal"
            >
              @{data.login}
            </a>
          </div>
        </div>

        {data.bio && (
          <p className="border-b border-rule px-8 py-6 text-[15px] leading-relaxed text-ink-soft">
            {data.bio}
          </p>
        )}

        <dl className="grid grid-cols-3 divide-x divide-rule">
          {stats.map(({ value, label }) => (
            <div key={label} className="py-7 text-center">
              <dd className="font-display text-3xl font-extrabold tracking-[-0.04em]">
                {value ?? '—'}
              </dd>
              <dt className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                {label}
              </dt>
            </div>
          ))}
        </dl>

      </div>
    </section>
  )
}

export default Github

export const GithubInfoLoader = async () => {
  const response = await fetch('https://api.github.com/users/abirh10')

  if (!response.ok) {
    throw new Response(
      response.status === 403
        ? 'GitHub API rate limit reached. Try again in a few minutes.'
        : 'Could not load that GitHub profile.',
      { status: response.status }
    )
  }

  return response.json()
}
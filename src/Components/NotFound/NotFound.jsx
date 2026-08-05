import { Link, useRouteError, isRouteErrorResponse } from 'react-router'

export default function NotFound() {
  const error = useRouteError()

  let code = '404'
  let message = "That page doesn't exist."

  if (isRouteErrorResponse(error)) {
    code = String(error.status)
    message = error.data || error.statusText
  } else if (error) {
    code = 'Error'
    message = error.message || 'Something went wrong.'
  }

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-5 py-32 text-center lg:px-8">
      <p className="font-display text-[clamp(4rem,14vw,9rem)] font-extrabold leading-none text-signal">
        {code}
      </p>
      <p className="mt-4 max-w-md text-[17px] text-ink-soft">{message}</p>
      <Link
        to="/"
        className="mt-10 rounded-full bg-ink px-6 py-3 text-sm font-medium text-panel transition-colors hover:bg-signal"
      >
        Back home
      </Link>
    </section>
  )
}
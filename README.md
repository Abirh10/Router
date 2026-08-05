# React Router Multi-Page App

A multi-page React site built with React Router v7, Vite, and Tailwind CSS v4. Covers nested layouts, URL parameters, and route loaders for data fetching.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)

## Routes

| Path | Page | Notes |
|---|---|---|
| `/` | Home | Index route |
| `/about` | About | |
| `/contact` | Contact | Controlled form |
| `/user/:userId` | User | Reads a URL parameter |
| `/github` | Github | Data fetched via a route loader |
| `*` | Not found | Catch-all, also serves as the error boundary |

## Running it

```bash
git clone https://github.com/Abirh10/my-router.git
cd my-router
npm install
npm run dev
```

```bash
npm run build     # production build
npm run preview   # serve the build locally
npm run lint      # eslint
```

## How the routing works

### Nested layout

`Layout.jsx` renders the header and footer once, with an `<Outlet />` in between. Child routes render into that slot, so navigation swaps only the page body — the chrome never remounts.

```jsx
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
  <Route path="about" element={<About />} />
</Route>
```

`index` marks the route that renders when the parent path matches exactly. Child paths are relative, so `path="about"` resolves to `/about` — a leading slash there would break the nesting.

**The failure mode worth knowing:** if `Layout` doesn't return anything, every route still matches but nothing renders and you get a blank page with a "Nothing was returned from render" error. Easy to write by accident, since an arrow function with `{ }` needs an explicit `return`.

### URL parameters

`:userId` in the path makes that segment a variable, readable with `useParams`:

```jsx
const { userId } = useParams()
```

Visiting `/user/abir` gives `userId === "abir"`. The name in the hook must match the name in the route.

### Route loaders

Rather than fetching inside a `useEffect`, the `/github` route declares a loader:

```jsx
<Route path="github" element={<Github />} loader={GithubInfoLoader} />
```

React Router runs the loader *before* rendering the component, then hands the result over via `useLoaderData()`. Two things fall out of this: no loading state to manage in the component, and no flash of empty UI, because the route doesn't render until the data is there.

The loader throws a `Response` on failure, which React Router routes to `errorElement` instead of crashing:

```js
if (!response.ok) {
  throw new Response('GitHub API rate limit reached.', { status: response.status })
}
```

Worth having — unauthenticated GitHub API calls are capped at 60/hour, so a 403 in development is a matter of when, not if.

### Link vs NavLink

`<Link>` navigates without a page reload. `<NavLink>` does the same but tells you whether it's the current route:

```jsx
<NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
```

Matching is prefix-based, so the root link needs `end` for an exact match — otherwise `/` counts as active on every page.

Use `NavLink` in navigation, `Link` everywhere else. Never `<a href>` for internal routes; that triggers a full page reload and wipes all state.

## Styling

Tailwind v4, configured entirely in `index.css` — no `tailwind.config.js`:

```css
@theme {
  --color-ink:    #17181C;
  --color-paper:  #EFEEEA;
  --color-signal: #E2483D;
  --font-display: 'Bricolage Grotesque', sans-serif;
}
```

Tokens defined there become utilities automatically — `bg-ink`, `text-signal`, `font-display`. Change a hex once and it propagates.

Bricolage Grotesque for headings at tight tracking, Instrument Sans for body. The vermillion accent is reserved for active and primary states rather than used as a general fill.

## Project structure

```
src/
├── main.jsx              # router definition
├── Layout.jsx            # shared chrome + <Outlet />
├── index.css             # tailwind theme tokens
└── Components/
    ├── Header/
    ├── Footer/
    ├── Home/
    ├── About/
    ├── Contact/
    ├── User/
    ├── Github/
    └── NotFound/
```


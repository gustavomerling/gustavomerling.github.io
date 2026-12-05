import { Suspense } from 'react'
import { Home, type HomeEntry } from '../ui/Home'
import { routeHref, useRoutePath } from './router'
import { findRoute, ROUTES } from './routes'

const HOME_ENTRIES: HomeEntry[] = ROUTES.map((r) => ({
  href: routeHref(r.path),
  title: r.title,
  description: r.description,
  milestone: r.milestone,
  ready: r.status === 'ready',
  params: r.params,
}))

export function App() {
  const route = findRoute(useRoutePath())
  if (!route?.page) return <Home entries={HOME_ENTRIES} />
  const Page = route.page
  return (
    <Suspense fallback={<p className="page-loading">Carregando…</p>}>
      <Page key={route.path} />
    </Suspense>
  )
}

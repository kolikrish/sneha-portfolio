export type PageRoute = '/' | '/work' | '/about' | '/b-roll' | '/playground'

export function normalizeRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/work' || clean === '/about' || clean === '/b-roll' || clean === '/playground') {
    return clean
  }
  return '/'
}

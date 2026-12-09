export type AppRoute =
  | { type: 'home' }
  | { type: 'project'; slug: 'truehire' | 'focusflow' };

export function parseRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/projects/truehire') {
    return { type: 'project', slug: 'truehire' };
  }
  if (normalized === '/projects/focusflow') {
    return { type: 'project', slug: 'focusflow' };
  }
  return { type: 'home' };
}

export function getProjectPath(slug: 'truehire' | 'focusflow'): string {
  return `/projects/${slug}`;
}

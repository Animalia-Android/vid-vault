import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  // Root shell at "/" – persists Topbar/Sidebar
  route('', 'routes/_shell.tsx', [
    index('routes/_index.tsx'),
    route('home', 'routes/home.tsx'),
    route('library', 'routes/library.tsx'),
    route('vault', 'routes/vault.tsx'),
    route('uploads', 'routes/uploads.tsx'),
    route('folders', 'routes/folders.tsx'),
    route('search', 'routes/search.tsx'),
  ]),

  // (Optional) routes that should NOT show the shell can live outside it, e.g.:
  // route('auth', 'routes/auth/_auth.tsx', [ ... ]),
] satisfies RouteConfig;

import {
  Outlet,
  NavLink,
  useLocation,
  useSearchParams,
  useNavigate,
} from 'react-router';
import Topbar from '~/components/Topbar';
import Sidebar from '~/components/Sidebar';
import { SidebarProvider } from '~/context/SidebarContext';
import { useEffect, useState } from 'react';

export default function ShellLayout() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const location = useLocation();

  // Keep input in sync with ?query in the URL
  const [query, setQuery] = useState(params.get('query') ?? '');
  useEffect(() => {
    // when URL changes (back/forward, navigation), sync input
    const urlQuery = params.get('query') ?? '';
    setQuery(urlQuery);
  }, [location.search]); // depends on current URL

  function onSearch() {
    const term = query.trim();
    navigate(term ? `/search?query=${encodeURIComponent(term)}` : '/');
  }

  return (
    <SidebarProvider>
      <div className="h-dvh flex flex-col">
        <Topbar
          query={query}
          setQuery={setQuery}
          onSearch={onSearch}
          onNewFolder={() => {}}
          onOpenUpload={() => {}}
          onQuickVault={() => {}}
        />

        <div className="flex flex-1 overflow-hidden">
          <Sidebar />

          <main className="flex-1 min-w-0 overflow-auto">
            <div className="mx-auto p-4">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

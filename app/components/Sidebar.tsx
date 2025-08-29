import {
  Library,
  Folder,
  Upload,
  Shield,
  Home,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { Link, useLocation } from 'react-router'; // Use react-router-dom for Link
import { useSidebar } from '~/context/SidebarContext'; // Import the custom hook

const items = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/library', label: 'Library', icon: Library },
  { to: '/folders', label: 'Folders', icon: Folder },
  { to: '/vault', label: 'Vault', icon: Shield },
  { to: '/upload', label: 'Upload', icon: Upload },
];

export default function Sidebar() {
  const { isCollapsed, toggleSidebar } = useSidebar();
  const { pathname, hash } = useLocation();
  const current = `${pathname}${hash || ''}`;

  return (
    <aside
      className={`hidden md:flex md:flex-col shrink-0 h-screen sticky top-0 border-r border-white/10 bg-black/20 backdrop-blur transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4 font-semibold tracking-tight">
        {/* {!isCollapsed && (
          <Link to="/" className="hover:opacity-90">
            VidVault
          </Link>
        )} */}
        <button
          onClick={toggleSidebar}
          className="p-1 rounded hover:bg-white/10 ml-auto"
        >
          {isCollapsed ?
            <ChevronsRight className="h-5 w-5" />
          : <ChevronsLeft className="h-5 w-5" />}
        </button>
      </div>
      <nav className="px-2 py-2 space-y-1">
        {items.map(({ to, label, icon: Icon }) => {
          const active =
            current === to || (to === '/app' && pathname === '/app');
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center rounded-lg px-3 py-2 text-sm hover:bg-white/10 ${
                active ? 'bg-white/10' : ''
              } ${isCollapsed ? 'justify-center' : 'gap-3'}`}
            >
              <Icon className="h-4 w-4" />
              {!isCollapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto p-3 text-xs text-gray-400">
        © {new Date().getFullYear()} VidVault
      </div>
    </aside>
  );
}

import { Lock, Search } from 'lucide-react';
import { Link } from 'react-router';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-black/20 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2">
          <Lock className="h-6 w-6 text-yellow-500" />
          <span className="font-semibold tracking-tight">VidVault</span>
        </Link>
        <div className="ml-auto flex items-center gap-3">
          <Link
            to="/search"
            className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 bg-white/5 hover:bg-white/10"
          >
            <Search className="h-4 w-4" />
            <span className="text-sm">Search</span>
          </Link>
          <Link
            to="/signin"
            className="rounded-lg px-3 py-1.5 bg-yellow-500 text-black text-sm font-medium hover:bg-yellow-400"
          >
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
}

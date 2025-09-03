// components/Topbar.tsx
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { Menu, Search, Plus, Upload, Shield, User, X } from 'lucide-react';

type Props = {
  query: string;
  setQuery: (v: string) => void;
  onSearch: () => void;
  onNewFolder: () => void;
  onOpenUpload: () => void;
  onQuickVault: () => void;
  onMenu?: () => void; // optional: toggle sidebar
  logoSrc?: string; // optional: override logo path
};

export default function Topbar({
  query,
  setQuery,
  onSearch,
  onNewFolder,
  onOpenUpload,
  onQuickVault,
  onMenu,
  logoSrc = '/assets/vidvault_safe_icon_white_32.png',
}: Props) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (mobileSearchOpen) inputRef.current?.focus();
  }, [mobileSearchOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur">
      {/* ROW: full width, no max-w so it truly spans across */}
      <div className="px-3 sm:px-4">
        <div className="flex h-14 items-center gap-2">
          {/* LEFT: menu (optional) + brand */}
          <button
            onClick={onMenu}
            aria-label="Toggle sidebar"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10"
          >
            <Menu className="h-5 w-5 text-white/80" />
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-white/5"
          >
            <img src={logoSrc} alt="VidVault" className="h-7 w-7" />
            <span className="text-lg font-extrabold tracking-tight leading-none">
              <span className="bg-gradient-to-br from-amber-300 to-yellow-500 bg-clip-text text-transparent">
                Vid
              </span>
              <span className="text-white">Vault</span>
            </span>
          </Link>

          {/* CENTER: search (desktop/tablet) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
            className="mx-auto hidden min-w-0 flex-1 items-center justify-center md:flex"
          >
            <div className="relative w-full max-w-2xl">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Search videos…"
                className="w-full rounded-full bg-white/5 pl-10 pr-12 py-2.5 text-sm text-white placeholder:text-white/50 outline-none border border-white/10 focus:border-amber-400/60"
              />
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/60" />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-10 items-center justify-center rounded-full bg-amber-500 text-black hover:bg-amber-400"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* RIGHT: actions */}
          <div className="ml-auto flex items-center gap-1.5">
            {/* Mobile search opener */}
            <button
              onClick={() => setMobileSearchOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10 md:hidden"
              aria-label="Search"
            >
              {mobileSearchOpen ?
                <X className="h-5 w-5 text-white/80" />
              : <Search className="h-5 w-5 text-white/80" />}
            </button>

            <button
              onClick={onNewFolder}
              className="hidden sm:inline-flex h-9 items-center gap-2 rounded-lg px-3 border border-white/15 text-white/90 hover:bg-white/10"
              title="New Folder"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden md:inline">Folder</span>
            </button>

            <button
              onClick={onOpenUpload}
              className="hidden sm:inline-flex h-9 items-center gap-2 rounded-lg px-3 border border-white/15 text-white/90 hover:bg-white/10"
              title="Upload"
            >
              <Upload className="h-4 w-4" />
              <span className="hidden md:inline">Uploads</span>
            </button>

            <button
              onClick={onQuickVault}
              className="inline-flex h-9 items-center gap-2 rounded-lg px-3 font-medium bg-amber-500 text-black hover:bg-amber-400"
              title="Vault a URL"
            >
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Vault</span>
            </button>

            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 hover:bg-white/10"
              title="Profile"
            >
              <User className="h-5 w-5 text-white/90" />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE SEARCH: full-width slide-down input */}
      <div
        className={`md:hidden ${mobileSearchOpen ? 'block' : 'hidden'} border-t border-white/10`}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
          className="px-3 pb-3 pt-2"
        >
          <div className="relative">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="Search videos…"
              className="w-full rounded-xl bg-white/5 pl-10 pr-12 py-2.5 text-sm text-white placeholder:text-white/50 outline-none border border-white/10 focus:border-amber-400/60"
            />
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/60" />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-10 items-center justify-center rounded-md bg-amber-500 text-black hover:bg-amber-400"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </header>
  );
}

// components/Topbar.tsx (only small changes)
import { Search, Plus, Upload, Shield } from 'lucide-react';

export default function Topbar({
  query,
  setQuery,
  onSearch,
  onNewFolder,
  onOpenUpload,
  onQuickVault,
}: {
  query: string;
  setQuery: (v: string) => void;
  onSearch: () => void;
  onNewFolder: () => void;
  onOpenUpload: () => void;
  onQuickVault: () => void;
}) {
  return (
    <div className="sticky top-0 z-30 border-b border-white/10 bg-black/20 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
        {/* Make the input a form so Enter triggers submit cleanly */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
          className="relative flex-1"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search videos…"
            className="w-full rounded-xl bg-white/5 border border-white/10 px-10 py-2 outline-none"
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          {/* no visible submit button needed */}
        </form>

        <button
          onClick={onNewFolder}
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-white/15 hover:bg-white/10"
          title="New Folder"
        >
          <Plus className="h-4 w-4" /> Folder
        </button>

        <button
          onClick={onOpenUpload}
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-white/15 hover:bg-white/10"
          title="Upload"
        >
          <Upload className="h-4 w-4" /> Upload
        </button>

        <button
          onClick={onQuickVault}
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 bg-yellow-500 text-black font-medium hover:bg-yellow-400"
          title="Vault a URL"
        >
          <Shield className="h-4 w-4" /> Vault
        </button>
      </div>
    </div>
  );
}

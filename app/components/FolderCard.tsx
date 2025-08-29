import { Folder } from 'lucide-react';

export type FolderMeta = {
  id: string;
  name: string;
  count?: number;
};

export default function FolderCard({ f }: { f: FolderMeta }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10">
      <div className="flex items-center gap-3">
        <div className="rounded-lg p-2 bg-white/10">
          <Folder className="h-5 w-5 text-emerald-300" />
        </div>
        <div>
          <div className="font-medium">{f.name}</div>
          {typeof f.count === 'number' && (
            <div className="text-xs text-gray-400">{f.count} videos</div>
          )}
        </div>
      </div>
    </div>
  );
}

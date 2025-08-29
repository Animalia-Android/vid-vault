import { EllipsisVertical, FolderPlus, Shield } from 'lucide-react';

export type VideoMeta = {
  id: string;
  title: string;
  thumbnail: string;
  source: 'youtube' | 'upload';
};

export default function VideoResultCard({
  v,
  onVault,
  onAddToFolder,
}: {
  v: VideoMeta;
  onVault: (v: VideoMeta) => void;
  onAddToFolder: (v: VideoMeta) => void;
}) {
  return (
    <article className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
      <div className="aspect-video bg-black/40">
        <img src={v.thumbnail} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold line-clamp-2">{v.title}</h3>
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="text-xs text-gray-400">
            {v.source === 'youtube' ? 'YouTube' : 'Upload'}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onAddToFolder(v)}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs border border-white/15 hover:bg-white/10"
              title="Add to folder"
            >
              <FolderPlus className="h-3.5 w-3.5" /> Add
            </button>
            <button
              onClick={() => onVault(v)}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs bg-yellow-500 text-black hover:bg-yellow-400"
              title="Vault"
            >
              <Shield className="h-3.5 w-3.5" /> Vault
            </button>
            <button className="rounded-lg p-1 hover:bg-white/10" title="More">
              <EllipsisVertical className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

// app/components/VideoCard.tsx
type Video = {
  id: string;
  title: string;
  channel: string;
  views: string;
  thumb: string;
  duration?: string;
};

export default function VideoCard({ video }: { video: Video }) {
  return (
    <article className="group cursor-pointer">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
        <img
          src={video.thumb}
          alt={video.title}
          className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]"
          loading="lazy"
        />
        {video.duration && (
          <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 text-xs text-white">
            {video.duration}
          </span>
        )}
      </div>
      <div className="mt-2 space-y-1">
        <h3 className="line-clamp-2 text-sm font-medium">{video.title}</h3>
        <p className="text-xs text-white/60">
          {video.channel} • {video.views}
        </p>
      </div>
    </article>
  );
}

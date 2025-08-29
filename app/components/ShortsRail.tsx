// app/components/ShortsRail.tsx
type ShortItem = { id: string; title: string; thumb: string; views: string };

export default function ShortsRail({ items }: { items: ShortItem[] }) {
  return (
    <section aria-label="Shorts">
      <h2 className="mb-3 text-lg font-semibold">Shorts</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {items.map((s) => (
          <article
            key={s.id}
            className="min-w-[180px] max-w-[200px]"
            role="button"
          >
            <div className="relative h-[320px] overflow-hidden rounded-2xl bg-black">
              <img
                src={s.thumb}
                alt={s.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <h3 className="mt-2 line-clamp-2 text-sm font-medium">{s.title}</h3>
            <p className="text-xs text-white/60">{s.views} views</p>
          </article>
        ))}
      </div>
    </section>
  );
}

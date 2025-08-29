// app/components/NewsRail.tsx
type NewsItem = { id: string; title: string; source: string; thumb: string };

export default function NewsRail({ items }: { items: NewsItem[] }) {
  return (
    <section aria-label="News">
      <h2 className="mb-4 text-lg font-semibold">News</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((n) => (
          <article key={n.id} className="rounded-xl border border-white/10 p-3">
            <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
              <img
                src={n.thumb}
                alt={n.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <h3 className="mt-3 line-clamp-2 text-base font-medium">
              {n.title}
            </h3>
            <p className="text-xs text-white/60">{n.source}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

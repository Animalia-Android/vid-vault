import VideoCard from '~/components/VideoCard';

export default function SearchResults({ query }: { query: string }) {
  // TODO: swap for your real fetch/query
  const items = Array.from({ length: 9 }, (_, i) => ({
    id: `res-${i}`,
    title: `${query ? `${query} — ` : ''}Result video #${i + 1}`,
    channel: 'Search Channel',
    views: `${(i + 1) * 2}K views`,
    thumb: `https://picsum.photos/seed/${encodeURIComponent(query || 'res')}${i}/480/270`,
    duration: '08:12',
  }));

  if (!query) {
    return (
      <p className="text-sm text-white/60">Try searching for something.</p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {items.map((v) => (
        <VideoCard key={v.id} video={v} />
      ))}
    </div>
  );
}

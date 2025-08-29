import NewsRail from '~/components/NewsRail';
import ShortsRail from '~/components/ShortsRail';
import VideoCard from '~/components/VideoCard';

const mockVideos = Array.from({ length: 12 }, (_, i) => ({
  id: `vid-${i + 1}`,
  title: `How to light interviews #${i + 1}`,
  channel: 'Cine Craft',
  views: `${(i + 1) * 3}K views`,
  thumb: `https://picsum.photos/seed/vid${i}/480/270`,
  duration: '12:34',
}));

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Suggestions */}
      <section aria-label="Top picks">
        <h2 className="mb-4 text-lg font-semibold">Suggested</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {mockVideos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </section>

      {/* Shorts */}
      <ShortsRail
        items={Array.from({ length: 12 }, (_, i) => ({
          id: `short-${i}`,
          title: `Quick tip #${i + 1}`,
          thumb: `https://picsum.photos/seed/short${i}/300/500`,
          views: `${(i + 1) * 10}K`,
        }))}
      />

      {/* News */}
      <NewsRail
        items={[
          {
            id: 'n1',
            title: 'Lighting breakdown: Rembrandt vs. Loop',
            source: 'VidVault News',
            thumb: 'https://picsum.photos/seed/news1/480/270',
          },
          {
            id: 'n2',
            title: 'DaVinci Resolve 19.5: What’s new',
            source: 'Editor’s Desk',
            thumb: 'https://picsum.photos/seed/news2/480/270',
          },
        ]}
      />
    </div>
  );
}

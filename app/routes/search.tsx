import { useSearchParams } from 'react-router-dom';
import SearchResults from '~/components/SearchResults';

export default function SearchPage() {
  const [params] = useSearchParams();
  const query = (params.get('query') || '').trim();

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">
        {query ? `Results for “${query}”` : 'Search'}
      </h1>
      <SearchResults query={query} />
    </div>
  );
}

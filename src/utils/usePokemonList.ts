import {useCallback, useEffect, useState} from 'react';
import {PokemonListItem} from '../types';
import {fetchPokemonPage} from './api';

export function usePokemonList() {
  const [items, setItems] = useState<PokemonListItem[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (off: number, append: boolean) => {
    try {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setError(null);
      const page = await fetchPokemonPage(off);
      setItems(prev => (append ? [...prev, ...page.items] : page.items));
      setHasMore(page.hasMore);
      setOffset(off + page.items.length);
    } catch {
      setError('Could not load Pokémon. Check your connection.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => { load(0, false); }, [load]);

  const loadMore = () => { if (!loadingMore && hasMore && !loading) load(offset, true); };
  const refresh = () => load(0, false);
  return {items, loading, loadingMore, error, hasMore, loadMore, refresh};
}

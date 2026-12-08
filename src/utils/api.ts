import {API_BASE, PAGE_SIZE} from '../constants';
import {Pokemon, PokemonListItem} from '../types';
import {artworkUrl} from './index';

export async function fetchPokemonPage(offset: number): Promise<{
  items: PokemonListItem[];
  hasMore: boolean;
}> {
  const res = await fetch(`${API_BASE}/pokemon?limit=${PAGE_SIZE}&offset=${offset}`);
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  return {items: data.results, hasMore: !!data.next};
}

function mapPokemon(d: any): Pokemon {
  return {
    id: d.id,
    name: d.name,
    image:
      d.sprites?.other?.['official-artwork']?.front_default ||
      d.sprites?.front_default ||
      artworkUrl(d.id),
    types: d.types.map((t: any) => t.type.name),
    stats: d.stats.map((s: any) => ({name: s.stat.name, value: s.base_stat})),
    abilities: d.abilities.map((a: any) => a.ability.name),
    height: d.height,
    weight: d.weight,
  };
}

export async function fetchPokemon(idOrName: string | number): Promise<Pokemon> {
  const res = await fetch(`${API_BASE}/pokemon/${String(idOrName).toLowerCase().trim()}`);
  if (!res.ok) throw new Error(res.status === 404 ? 'not_found' : 'Network error');
  return mapPokemon(await res.json());
}

export async function fetchTypes(): Promise<string[]> {
  const res = await fetch(`${API_BASE}/type`);
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  const skip = new Set(['unknown', 'shadow', 'stellar']);
  return data.results.map((t: any) => t.name).filter((n: string) => !skip.has(n));
}

export async function fetchPokemonByType(type: string): Promise<PokemonListItem[]> {
  const res = await fetch(`${API_BASE}/type/${type.toLowerCase()}`);
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  return data.pokemon.map((p: any) => p.pokemon as PokemonListItem);
}

export async function fetchPokemonCount(): Promise<number> {
  const res = await fetch(`${API_BASE}/pokemon?limit=1`);
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  return data.count;
}

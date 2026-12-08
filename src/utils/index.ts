import {TC} from '../constants';

export function typeColor(type: string) {
  return TC[type.toLowerCase()] || '#9aa0a6';
}

export function padId(id: number) {
  return '#' + String(id).padStart(3, '0');
}

export function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function idFromUrl(url: string): number {
  const m = url.match(/\/pokemon\/(\d+)\/?$/);
  return m ? Number(m[1]) : 0;
}

export function artworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

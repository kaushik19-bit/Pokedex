import {create} from 'zustand';

type FilterState = {
  q: string;
  types: string[]; // selected type names lowercase
  gen: number | 'all';
  setQ: (q: string) => void;
  setTypes: (types: string[]) => void;
  setGen: (gen: number | 'all') => void;
  toggleType: (t: string) => void;
  clear: () => void;
};

export const useFilterStore = create<FilterState>(set => ({
  q: '',
  types: [],
  gen: 'all',
  setQ: q => set({q}),
  setTypes: types => set({types}),
  setGen: gen => set({gen}),
  toggleType: t => set(s => {
    const has = s.types.includes(t);
    return {types: has ? s.types.filter(x => x !== t) : [...s.types, t]};
  }),
  clear: () => set({q: '', types: [], gen: 'all'}),
}));

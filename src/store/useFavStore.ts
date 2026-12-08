import {create} from 'zustand';
import {MMKV} from 'react-native-mmkv';
import {FAV_KEY} from '../constants';
import {Pokemon} from '../types';

const storage = new MMKV({id: 'creaturedex'});

type FavMap = Record<number, Pokemon>;

type FavState = {
  favs: FavMap;
  ready: boolean;
  hydrate: () => void;
  toggleFav: (p: Pokemon) => void;
  isFav: (id: number) => boolean;
  favList: () => Pokemon[];
};

export const useFavStore = create<FavState>((set, get) => ({
  favs: {},
  ready: false,
  hydrate: () => {
    const v = storage.getString(FAV_KEY);
    if (v) {
      try { set({favs: JSON.parse(v)}); } catch {}
    }
    set({ready: true});
  },
  toggleFav: (p: Pokemon) => {
    const next = {...get().favs};
    if (next[p.id]) delete next[p.id];
    else next[p.id] = p;
    set({favs: next});
    storage.set(FAV_KEY, JSON.stringify(next));
  },
  isFav: (id: number) => !!get().favs[id],
  favList: () => Object.values(get().favs).sort((a, b) => a.id - b.id),
}));

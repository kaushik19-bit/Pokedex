import React, {useEffect, useState} from 'react';
import {PokemonCard} from './PokemonCard';
import {PokemonListItem} from '../types';
import {idFromUrl} from '../utils';
import {detailCache} from '../utils/pokemonCache';
import {fetchPokemon} from '../utils/api';

export function PokemonListCard({item, onPress}: {item: PokemonListItem; onPress: () => void}) {
  const id = idFromUrl(item.url);
  const [types, setTypes] = useState<string[]>(detailCache[id]?.types || []);
  useEffect(() => {
    let alive = true;
    if (detailCache[id]) { setTypes(detailCache[id].types); return; }
    fetchPokemon(id).then(d => { detailCache[id] = d; if (alive) setTypes(d.types); }).catch(() => {});
    return () => { alive = false; };
  }, [id]);
  return <PokemonCard item={item} types={types} onPress={onPress} />;
}

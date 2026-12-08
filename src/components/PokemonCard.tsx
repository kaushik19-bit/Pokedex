import React from 'react';
import {artworkUrl, idFromUrl} from '../utils';
import {PokemonListItem} from '../types';
import {PokemonCardFull} from './PokemonCardFull';

export function PokemonCard({
  item,
  types = [],
  onPress,
}: {
  item: PokemonListItem;
  types?: string[];
  onPress: () => void;
}) {
  const id = idFromUrl(item.url);
  return (
    <PokemonCardFull
      id={id}
      name={item.name}
      types={types}
      image={artworkUrl(id)}
      onPress={onPress}
    />
  );
}

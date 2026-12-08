export type PokemonListItem = {
  name: string;
  url: string;
};

export type Pokemon = {
  id: number;
  name: string;
  image: string;
  types: string[];
  stats: {name: string; value: number}[];
  abilities: string[];
  height: number; // decimetres
  weight: number; // hectograms
};

export type RootStackParamList = {
  Tabs: undefined;
  Detail: {id: number; seed?: Pokemon};
  Filter: undefined;
};

export type TabParamList = {
  Home: undefined;
  Explore: undefined;
  Favorites: undefined;
  More: undefined;
};

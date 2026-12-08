export const API_BASE = 'https://pokeapi.co/api/v2';
export const PAGE_SIZE = 20;
export const FAV_KEY = 'creaturedex:favs';

export const TC: Record<string, string> = {
  normal: '#9aa0a6',
  fire: '#f08030',
  water: '#4a90e2',
  grass: '#5fbd58',
  electric: '#f7c331',
  ice: '#6fd0e0',
  fighting: '#c22e28',
  poison: '#a45bc0',
  ground: '#d9a95a',
  flying: '#8fa8e8',
  psychic: '#f95587',
  bug: '#a6b91a',
  rock: '#b6a136',
  ghost: '#7a62b8',
  dragon: '#6f35fc',
  dark: '#6a5a50',
  steel: '#5a8ea1',
  fairy: '#ee99ac',
};

export const STAT_COLORS = ['#5fbd58', '#f08030', '#4a90e2', '#8a5cf6', '#26c6c6', '#f95587'];
export const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
};

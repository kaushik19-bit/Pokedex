# CreatureDex (Pokédex)

React Native app (bare RN CLI) that lets you browse Pokémon from PokéAPI, view details, search/filter, and keep a persistent favourites collection.

## Run

```bash
npm install
# iOS (after native deps change)
cd ios && pod install && cd ..
npm run ios
# Android
npm run android
```

Start Metro separately if needed: `npm start`.

## What it does

- **Home**: paginated Pokémon grid (artwork, name, ID, type badges) with name/ID search and load-more on scroll.
- **Details**: high-res artwork, types, height/weight, base stats, abilities, add/remove favourite.
- **Explore**: search + type filter chips (from API) over the Pokémon list; clear to reset.
- **Favourites**: saved Pokémon with collection count/progress vs total available; persisted with AsyncStorage; empty state.

## Architecture

```
src/
  assets/        # app assets placeholder
  components/    # UI components + index.ts barrel
  constants/     # API/config/constants
  navigations/   # AppNavigator (stack) + TabNavigator (bottom tabs)
  screens/       # Home, Explore, Favorites, Detail
  store/         # Zustand store (favourites) persisted to AsyncStorage
  theme/         # colors
  types/         # shared TS types
  utils/         # API calls, helpers, small hooks/cache
```

- Navigation: React Navigation (native stack + bottom tabs).
- State: Zustand store (`src/store/useFavStore.ts`) for favourites. No API context.
- Data: PokéAPI v2 calls in `src/utils/api.ts`, mapped to app types.

## API

Live data from [PokéAPI v2](https://pokeapi.co/docs/v2) (no API key): names/IDs, official artwork sprites, types, base stats, abilities, height, weight, listing and type filters.

## Notes

- Network errors show a retry action; lists/cards show loading states.
- Favourites store the Pokémon snapshot so the collection works offline after first save.

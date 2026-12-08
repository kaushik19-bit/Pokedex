# CreatureDex (Pokédex)

A React Native (bare RN CLI) Pokédex app that uses live data from [PokéAPI v2](https://pokeapi.co/docs/v2). Browse Pokémon, view details, filter/search, and keep a persistent favourites collection.

## Demo

> Demo video: [`src/assets/video/PokedexDemo.mov`](src/assets/video/PokedexDemo.mov)

<video src="src/assets/video/PokedexDemo.mov" controls width="360">
  Your browser does not support the video tag. Download/play the demo here:
  <a href="src/assets/video/PokedexDemo.mov">PokedexDemo.mov</a>
</video>

## Features

- **Home**: paginated Pokémon grid with official artwork, name, ID, and type badges. Search by name/ID, quick type chips, and “More” filter. Load more on scroll.
- **Details**: high-res artwork, name/ID, types, height/weight, base stats, abilities, and favourite (heart) toggle. Share action.
- **Explore**: browse Pokémon with category chips (All/Starters/Water/Grass/Dragon) and a filter shortcut; row view with type badges and favourite toggle.
- **Filter**: search by name/ID, multi-select type filters (from API), generation filter, clear all, and apply.
- **Favourites / Collection**: saved Pokémon grid, collection count and progress vs total available Pokémon, empty state when none saved.
- **More**: placeholder screen (“Coming soon”).
- **Theme**: light/dark theme (system default on launch) with in-app toggle.
- **States**: loading, empty, and network/error states with retry.

## Tech Stack

- **React Native** `0.88.1` (bare CLI) / React `19.3.0` / TypeScript
- **Navigation**: React Navigation (native stack + bottom tabs)
- **State**: Zustand
- **Persistence**: `react-native-mmkv` (favourites stored locally and restored on app start)
- **API**: PokéAPI v2 (live data, no hardcoded Pokémon records)

## Project Structure

```text
src/
  assets/        # app assets (including demo video)
  components/    # reusable UI components + barrel export (index.ts)
  constants/     # app/API constants
  navigations/   # AppNavigator (stack) + TabNavigator (bottom tabs)
  screens/       # Home, Explore, Favorites, Detail, Filter, More
  store/         # Zustand stores (favourites, theme, filters)
  theme/         # light/dark colors and hooks
  types/         # shared TypeScript types
  utils/         # PokéAPI calls, mappers, small hooks/cache
```

## Setup & Run

### Prerequisites

- Node.js `>= 22.11.0`
- React Native environment set up (Xcode for iOS, Android Studio/SDK for Android)
- CocoaPods for iOS

### Install

```bash
npm install
```

### iOS

```bash
cd ios
pod install
cd ..
npm run ios
```

### Android

```bash
npm run android
```

Start Metro separately if needed:

```bash
npm start
```

## API

Live data is fetched from PokéAPI v2:

- Pokémon list/details: `https://pokeapi.co/api/v2/pokemon`
- Types/filters: `https://pokeapi.co/api/v2/type`

The app uses API data for names, IDs, official artwork sprites, types, base stats, abilities, height, and weight.

## Notes

- Favourites are persisted in MMKV (`creaturedex` storage) and survive app restarts.
- Pokémon detail/type data is cached in-memory during a session to reduce repeated requests.
- Network failures show a retry action; list/detail screens show loading states.
- The default template test (`__tests__/App.test.tsx`) may not reflect the current app UI.

import {create} from 'zustand';
import {Appearance} from 'react-native';

type ThemeState = {
  dark: boolean;
  toggle: () => void;
};

export const useThemeStore = create<ThemeState>(set => ({
  dark: Appearance.getColorScheme() === 'dark',
  toggle: () => set(s => ({dark: !s.dark})),
}));

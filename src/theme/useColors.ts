import {dark, light} from './index';
import {useThemeStore} from '../store/useThemeStore';

export function useColors() {
  const isDark = useThemeStore(s => s.dark);
  return isDark ? dark : light;
}

export function useIsDark() {
  return useThemeStore(s => s.dark);
}

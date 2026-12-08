import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer, DarkTheme, DefaultTheme} from '@react-navigation/native';
import {AppNavigator} from './src/navigations';
import {useFavStore, useThemeStore} from './src/store';
import {dark, light} from './src/theme';

export default function App() {
  const hydrate = useFavStore(s => s.hydrate);
  const isDark = useThemeStore(s => s.dark);

  useEffect(() => { hydrate(); }, [hydrate]);

  const navTheme = isDark
    ? {...DarkTheme, colors: {...DarkTheme.colors, background: dark.bg, card: dark.card, text: dark.ink, border: dark.line}}
    : {...DefaultTheme, colors: {...DefaultTheme.colors, background: light.bg, card: light.card, text: light.ink, border: light.line}};

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navTheme}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

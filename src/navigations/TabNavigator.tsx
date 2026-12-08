import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {ExploreScreen, FavoritesScreen, HomeScreen, MoreScreen} from '../screens';
import {TabParamList} from '../types';
import {useColors} from '../theme/useColors';
import {GridIcon, HomeIcon, MenuIcon, Pokeball} from '../components';

const Tab = createBottomTabNavigator<TabParamList>();

export function TabNavigator() {
  const colors = useColors();

  return (
    <Tab.Navigator
      screenOptions={{headerShown: false}}
      tabBar={({state, navigation}) => {
        const active = state.routes[state.index].name;
        const go = (name: keyof TabParamList) => navigation.navigate(name);
        const item = (name: keyof TabParamList, Icon: React.ComponentType<{color?: string; size?: number}>, label: string) => {
          const on = active === name;
          const c = on ? colors.acc : colors.mute;
          return (
            <Pressable key={name} style={styles.item} onPress={() => go(name)}>
              <Icon color={c} size={24} />
              <Text style={[styles.label, {color: c, fontWeight: on ? '800' : '700'}]}>{label}</Text>
            </Pressable>
          );
        };
        const Star = ({color = colors.mute, size = 24}: {color?: string; size?: number}) => (
          <Text style={{fontSize: size, color, lineHeight: size + 2}}>☆</Text>
        );
        return (
          <View style={[styles.bar, {backgroundColor: colors.tab, borderTopColor: colors.line}]}>
            {item('Home', HomeIcon, 'Home')}
            {item('Explore', Star, 'Favorites')}
            <Pressable style={styles.center} onPress={() => {
              const id = Math.floor(Math.random() * 1025) + 1;
              navigation.getParent()?.navigate('Detail', {id});
            }}>
              <View style={{marginTop: -18}}>
                <Pokeball size={52} />
              </View>
            </Pressable>
            {item('Favorites', GridIcon, 'Collection')}
            {item('More', MenuIcon, 'More')}
          </View>
        );
      }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  bar: {flexDirection: 'row', borderTopWidth: 1, height: 78, paddingBottom: 10, paddingTop: 8},
  item: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  center: {width: 72, alignItems: 'center', justifyContent: 'flex-start'},
  icon: {fontSize: 20},
  label: {fontSize: 11, marginTop: 3},
});

import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {HomeScreen, ExploreScreen, FavoritesScreen} from '../screens';
import {TabParamList} from '../types';
import {useColors} from '../theme/useColors';
import {useThemeStore} from '../store';
import {Pokeball} from '../components';

const Tab = createBottomTabNavigator<TabParamList>();

export function TabNavigator() {
  const colors = useColors();
  const toggle = useThemeStore(s => s.toggle);

  return (
    <Tab.Navigator
      screenOptions={{headerShown: false}}
      tabBar={({state, navigation}) => {
        const active = state.routes[state.index].name;
        const go = (name: keyof TabParamList) => navigation.navigate(name);
        const item = (name: keyof TabParamList, icon: string, label: string) => {
          const on = active === name;
          return (
            <Pressable key={name} style={styles.item} onPress={() => go(name)}>
              <Text style={[styles.icon, {color: on ? colors.acc : colors.mute}]}>{icon}</Text>
              <Text style={[styles.label, {color: on ? colors.acc : colors.mute, fontWeight: on ? '800' : '700'}]}>{label}</Text>
            </Pressable>
          );
        };
        return (
          <View style={[styles.bar, {backgroundColor: colors.tab, borderTopColor: colors.line}]}>
            {item('Home', '⌂', 'Home')}
            {item('Explore', '☆', 'Favorites')}
            <Pressable style={styles.center} onPress={() => {
              const id = Math.floor(Math.random() * 1025) + 1;
              navigation.getParent()?.navigate('Detail', {id});
            }}>
              <View style={{marginTop: -18}}>
                <Pokeball size={52} />
              </View>
            </Pressable>
            {item('Favorites', '▦', 'Collection')}
            <Pressable style={styles.item} onPress={toggle}>
              <Text style={[styles.icon, {color: colors.mute}]}>≡</Text>
              <Text style={[styles.label, {color: colors.mute}]}>More</Text>
            </Pressable>
          </View>
        );
      }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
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

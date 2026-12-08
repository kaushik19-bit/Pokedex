import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {cap, typeColor} from '../utils';
import {useColors} from '../theme/useColors';

export function TypeBadge({type, small}: {type: string; small?: boolean}) {
  const colors = useColors();
  const c = typeColor(type);
  return (
    <View style={[styles.badge, {backgroundColor: c + '33'}, small && styles.badgeSm]}>
      <View style={[styles.dot, {backgroundColor: c}]} />
      <Text style={[styles.badgeText, {color: colors.ink}, small && {fontSize: 10}]}>{cap(type)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginRight: 4, marginBottom: 2},
  badgeSm: {paddingHorizontal: 6, paddingVertical: 3},
  dot: {width: 6, height: 6, borderRadius: 3, marginRight: 4},
  badgeText: {fontSize: 11, fontWeight: '700'},
});

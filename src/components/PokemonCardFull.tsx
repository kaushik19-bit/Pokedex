import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useColors} from '../theme/useColors';
import {cap, padId, typeColor} from '../utils';
import {TypeBadge} from './TypeBadge';

export function PokemonCardFull({
  id,
  name,
  types,
  image,
  onPress,
}: {
  id: number;
  name: string;
  types: string[];
  image: string;
  onPress: () => void;
}) {
  const colors = useColors();
  const c = typeColor(types[0] || 'normal');
  return (
    <Pressable style={[styles.card, {backgroundColor: c + '18', borderColor: colors.line}]} onPress={onPress}>
      <View style={styles.artWrap}>
        <Image source={{uri: image}} style={styles.art} resizeMode="contain" />
      </View>
      <Text style={[styles.cardId, {color: colors.mute}]}>{padId(id)}</Text>
      <Text style={[styles.cardName, {color: colors.ink}]} numberOfLines={1}>{cap(name)}</Text>
      <View style={styles.badgeRow}>{types.map(t => <TypeBadge key={t} type={t} small />)}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {flex: 1, borderRadius: 20, padding: 10, margin: 6, borderWidth: 1, minHeight: 170},
  artWrap: {alignItems: 'center', justifyContent: 'center', height: 100},
  art: {width: 96, height: 96},
  cardId: {fontSize: 11, fontWeight: '700', marginTop: 4},
  cardName: {fontSize: 15, fontWeight: '800', marginVertical: 2},
  badgeRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: 4},
});

import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {FlatList, Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {Empty, ErrorView, Loader, TypeBadge} from '../components';
import {FilterIcon} from '../components/FilterIcon';
import {fetchPokemon, fetchPokemonByType} from '../utils/api';
import {cap, idFromUrl, padId, typeColor} from '../utils';
import {detailCache} from '../utils/pokemonCache';
import {usePokemonList} from '../utils/usePokemonList';
import {useColors} from '../theme/useColors';
import {useFavStore} from '../store';
import {Pokemon, PokemonListItem, RootStackParamList, TabParamList} from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Explore'>,
  NativeStackScreenProps<RootStackParamList>
>;

const STARTERS = new Set([1, 4, 7, 152, 155, 158, 252, 255, 258, 387, 390, 393, 495, 498, 501, 650, 653, 656, 722, 725, 728, 810, 813, 816, 906, 909, 912]);
const CHIPS: {name: string; color: string}[] = [
  {name: 'All', color: ''},
  {name: 'Starters', color: '#5fbd58'},
  {name: 'Water', color: '#4a90e2'},
  {name: 'Grass', color: '#5fbd58'},
  {name: 'Dragon', color: '#6f35fc'},
];

function Row({item, onPress}: {item: PokemonListItem; onPress: () => void}) {
  const colors = useColors();
  const id = idFromUrl(item.url);
  const [p, setP] = useState<Pokemon | null>(detailCache[id] || null);
  const fav = useFavStore(s => !!s.favs[id]);
  const toggleFav = useFavStore(s => s.toggleFav);

  useEffect(() => {
    let alive = true;
    if (detailCache[id]) { setP(detailCache[id]); return; }
    fetchPokemon(id).then(d => { detailCache[id] = d; if (alive) setP(d); }).catch(() => {});
    return () => { alive = false; };
  }, [id]);

  const types = p?.types || [];
  const c = typeColor(types[0] || 'normal');

  return (
    <Pressable onPress={onPress} style={[styles.row, {backgroundColor: c + '22', borderColor: colors.line}]}>
      <Image
        source={{uri: p?.image || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}}
        style={styles.art}
      />
      <View style={{flex: 1}}>
        <Text style={[styles.id, {color: colors.mute}]}>{padId(id)}</Text>
        <Text style={[styles.name, {color: colors.ink}]} numberOfLines={1}>{cap(item.name)}</Text>
      </View>
      <View style={styles.types}>
        {types.map(t => <TypeBadge key={t} type={t} small />)}
      </View>
      <Pressable
        onPress={() => p && toggleFav(p)}
        hitSlop={8}
        style={styles.heartBtn}>
        <Text style={{fontSize: 22, color: fav ? colors.danger : colors.mute}}>{fav ? '♥' : '♡'}</Text>
      </Pressable>
    </Pressable>
  );
}

export function ExploreScreen({navigation}: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [chip, setChip] = useState('All');
  const [items, setItems] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const all = usePokemonList();

  const load = useCallback(async (c: string) => {
    if (c === 'All' || c === 'Starters') { setItems([]); return; }
    setLoading(true); setError(null);
    try { setItems(await fetchPokemonByType(c.toLowerCase())); }
    catch { setError('Could not load Pokémon. Check your connection.'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(chip); }, [chip, load]);

  const source = (chip === 'All' || chip === 'Starters') ? all.items : items;
  const filtered = useMemo(() => {
    if (chip === 'Starters') return source.filter(it => STARTERS.has(idFromUrl(it.url)));
    return source;
  }, [source, chip]);

  const showLoading = (chip === 'All' || chip === 'Starters') ? all.loading : loading;
  const showError = (chip === 'All' || chip === 'Starters') ? all.error : error;

  return (
    <View style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, {color: colors.ink}]}>Explore</Text>
          <Pressable
            onPress={() => (navigation as any).navigate('Filter')}
            style={styles.iconBtn}>
            <FilterIcon color={colors.ink} />
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingVertical: 12}}>
          {CHIPS.map(({name, color}) => {
            const on = chip === name;
            const onColor = color || colors.acc;
            return (
              <Pressable
                key={name}
                onPress={() => setChip(name)}
                style={[styles.chip, {borderColor: on ? onColor : colors.line, backgroundColor: on ? onColor : colors.card}]}>
                <Text style={[styles.chipText, {color: on ? '#fff' : colors.ink}]}>{name}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {showLoading ? <Loader text="Loading Pokémon..." /> : showError ? (
        <ErrorView message={showError} onRetry={() => chip === 'All' || chip === 'Starters' ? all.refresh() : load(chip)} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={it => it.name}
          contentContainerStyle={{paddingHorizontal: 16, paddingBottom: 16}}
          renderItem={({item}) => <Row item={item} onPress={() => navigation.navigate('Detail', {id: idFromUrl(item.url)})} />}
          onEndReached={() => { if (chip === 'All') all.loadMore(); }}
          onEndReachedThreshold={0.4}
          ListFooterComponent={(chip === 'All' && all.loadingMore) ? <Loader text="Loading more..." /> : <View />}
          ListEmptyComponent={<Empty text="No Pokémon found." />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  header: {paddingHorizontal: 16, paddingTop: 10},
  titleRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  title: {fontSize: 28, fontWeight: '800'},
  iconBtn: {width: 44, height: 44, alignItems: 'center', justifyContent: 'center'},
  chip: {paddingHorizontal: 16, paddingVertical: 8, borderRadius: 18, borderWidth: 1, marginRight: 8},
  chipText: {fontSize: 13, fontWeight: '700'},
  row: {flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 20, borderWidth: 1, marginBottom: 10},
  art: {width: 52, height: 52, marginRight: 10},
  id: {fontSize: 11, fontWeight: '700'},
  name: {fontSize: 16, fontWeight: '800', marginTop: 1},
  types: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: 150},
  heartBtn: {paddingLeft: 8, paddingVertical: 4},
});

import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {Empty, ErrorView, FilterIcon, GearIcon, HeartIcon, Loader, Pokeball, PokemonListCard, SearchIcon, TypeBadge} from '../components';
import {fetchPokemon, fetchPokemonByType} from '../utils/api';
import {cap, idFromUrl, padId, typeColor} from '../utils';
import {usePokemonList} from '../utils/usePokemonList';
import {useColors} from '../theme/useColors';
import {useFilterStore, useThemeStore} from '../store';
import {Pokemon, PokemonListItem, RootStackParamList, TabParamList} from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

const QUICK_TYPES = ['normal', 'fire', 'water', 'grass'];
const genRange = (g: number) => {
  // coarse ranges; enough for filter UI
  const r: Record<number, [number, number]> = {1:[1,151],2:[152,251],3:[252,386],4:[387,493],5:[494,649]};
  return r[g] || [0, 99999];
};

export function HomeScreen({navigation}: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const toggleTheme = useThemeStore(s => s.toggle);
  const {q, types: selTypes, gen, setQ, setTypes, clear} = useFilterStore();
  const all = usePokemonList();

  const [typeItems, setTypeItems] = useState<PokemonListItem[]>([]);
  const [typeLoading, setTypeLoading] = useState(false);
  const [typeErr, setTypeErr] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [searchErr, setSearchErr] = useState<string | null>(null);
  const [searchResult, setSearchResult] = useState<Pokemon | null>(null);

  const loadType = useCallback(async (t: string[]) => {
    if (!t.length) { setTypeItems([]); return; }
    setTypeLoading(true); setTypeErr(null);
    try {
      const lists = await Promise.all(t.map(x => fetchPokemonByType(x)));
      const seen = new Set<string>();
      const merged: PokemonListItem[] = [];
      for (const list of lists) for (const it of list) { if (!seen.has(it.name)) { seen.add(it.name); merged.push(it); } }
      merged.sort((a,b)=>idFromUrl(a.url)-idFromUrl(b.url));
      setTypeItems(merged);
    } catch { setTypeErr('Could not load filtered Pokémon. Check your connection.'); }
    finally { setTypeLoading(false); }
  }, []);

  useEffect(() => { loadType(selTypes); }, [selTypes, loadType]);

  const source = selTypes.length ? typeItems : all.items;
  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return source.filter(it => {
      const id = idFromUrl(it.url);
      if (gen !== 'all') { const [a,b] = genRange(gen); if (id < a || id > b) return false; }
      if (!t) return true;
      return it.name.includes(t) || String(id) === t || padId(id).toLowerCase().includes(t);
    });
  }, [source, q, gen]);

  const onSearch = async () => {
    const t = q.trim().toLowerCase();
    if (!t) { setSearchResult(null); setSearchErr(null); return; }
    const local = source.some(it => { const id = String(idFromUrl(it.url)); return it.name.includes(t) || id === t; });
    if (local) { setSearchResult(null); setSearchErr(null); return; }
    setSearching(true); setSearchErr(null);
    try { setSearchResult(await fetchPokemon(t)); }
    catch (e: any) { setSearchResult(null); setSearchErr(e.message === 'not_found' ? 'No Pokémon found.' : 'Could not search. Check your connection.'); }
    finally { setSearching(false); }
  };

  const header = (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Pokeball size={44} />
          <View style={{marginLeft: 10}}>
            <Text style={[styles.title, {color: colors.ink}]}>Pokédex</Text>
            <Text style={[styles.subtitle, {color: colors.mute}]}>Gotta catch 'em all!</Text>
          </View>
        </View>
        <View style={{flexDirection: 'row'}}>
          <Pressable onPress={() => navigation.navigate('Favorites')} style={styles.iconBtn}>
            <HeartIcon color={colors.danger} size={24} filled />
          </Pressable>
          <Pressable onPress={toggleTheme} style={styles.iconBtn}>
            <GearIcon color={colors.ink} size={24} />
          </Pressable>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <View style={[styles.searchRow, {backgroundColor: colors.card, borderColor: colors.line}]}>
          <View style={{marginRight: 10}}><SearchIcon color={colors.mute} size={22} /></View>
          <TextInput
            style={[styles.searchInput, {color: colors.ink}]}
            placeholder="Search Pokémon by name or ID..."
            placeholderTextColor={colors.mute}
            value={q}
            onChangeText={v => { setQ(v); setSearchResult(null); setSearchErr(null); }}
            onSubmitEditing={onSearch}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {q.length > 0 && (
            <Pressable onPress={() => { setQ(''); setSearchResult(null); setSearchErr(null); }} style={styles.clearBtn}>
              <Text style={{color: colors.mute, fontSize: 16}}>✕</Text>
            </Pressable>
          )}
        </View>
        <Pressable onPress={() => navigation.navigate('Filter')} style={[styles.filterBtn, {backgroundColor: colors.acc}]}>
          <FilterIcon color="#fff" />
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingVertical: 12}}>
        {(() => {
          const on = !selTypes.length && gen === 'all';
          return (
            <Pressable style={[styles.chip, {borderColor: on ? colors.acc : colors.line, backgroundColor: on ? colors.acc : '#88888838'}]} onPress={() => clear()}>
              <Text style={[styles.chipText, {color: on ? '#fff' : colors.ink}]}>All</Text>
            </Pressable>
          );
        })()}
        {QUICK_TYPES.map(t => {
          const on = selTypes.length === 1 && selTypes[0] === t;
          const c = typeColor(t);
          return (
            <Pressable key={t} style={[styles.chip, {borderColor: on ? colors.acc : colors.line, backgroundColor: on ? colors.acc : c + '38'}]} onPress={() => setTypes(on ? [] : [t])}>
              <Text style={[styles.chipText, {color: on ? '#fff' : colors.ink}]}>{cap(t)}</Text>
            </Pressable>
          );
        })}
        <Pressable style={[styles.chip, {borderColor: colors.line, backgroundColor: '#88888838'}]} onPress={() => navigation.navigate('Filter')}>
          <Text style={[styles.chipText, {color: colors.ink}]}>More ▾</Text>
        </Pressable>
      </ScrollView>

      {searching && <Text style={[styles.muted, {color: colors.mute}]}>Searching...</Text>}
      {searchErr ? <Text style={[styles.errInline, {color: colors.danger}]}>{searchErr}</Text> : null}
      {searchResult && (
        <Pressable style={[styles.searchResult, {backgroundColor: colors.card, borderColor: colors.line}]} onPress={() => navigation.navigate('Detail', {id: searchResult.id, seed: searchResult})}>
          <Image source={{uri: searchResult.image}} style={{width: 56, height: 56}} />
          <View style={{marginLeft: 10, flex: 1}}>
            <Text style={{fontSize: 11, color: colors.mute, fontWeight: '700'}}>{padId(searchResult.id)}</Text>
            <Text style={{fontSize: 16, fontWeight: '800', color: colors.ink}}>{cap(searchResult.name)}</Text>
          </View>
          <View style={{flexDirection: 'row'}}>{searchResult.types.map(t => <TypeBadge key={t} type={t} small />)}</View>
        </Pressable>
      )}
    </View>
  );

  const showLoading = selTypes.length ? typeLoading : all.loading;
  const showError = selTypes.length ? typeErr : all.error;
  const onRetry = selTypes.length ? () => loadType(selTypes) : all.refresh;

  if (showLoading) return <View style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}>{header}<Loader text="Loading Pokémon..." /></View>;
  if (showError) return <View style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}>{header}<ErrorView message={showError} onRetry={onRetry} /></View>;

  return (
    <FlatList
      style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}
      data={filtered}
      keyExtractor={it => it.name}
      numColumns={2}
      ListHeaderComponent={header}
      contentContainerStyle={styles.listPad}
      columnWrapperStyle={{paddingHorizontal: 10}}
      renderItem={({item}) => <PokemonListCard item={item} onPress={() => navigation.navigate('Detail', {id: idFromUrl(item.url)})} />}
      onEndReached={() => { if (!q.trim() && !selTypes.length && gen === 'all') all.loadMore(); }}
      onEndReachedThreshold={0.4}
      ListFooterComponent={!selTypes.length && all.loadingMore ? <Loader text="Loading more..." /> : !selTypes.length && !all.hasMore && !q.trim() && gen === 'all' ? <Text style={[styles.muted, {color: colors.mute}]}>You've seen them all.</Text> : <View />}
      ListEmptyComponent={<Empty text="No Pokémon match." />}
    />
  );
}


const styles = StyleSheet.create({
  screen: {flex: 1},
  header: {paddingHorizontal: 16, paddingBottom: 4},
  titleRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  title: {fontSize: 28, fontWeight: '800'},
  subtitle: {fontSize: 14, marginTop: 2},
  iconBtn: {width: 40, height: 40, alignItems: 'center', justifyContent: 'center'},
  searchWrap: {flexDirection: 'row', alignItems: 'center', marginTop: 16, gap: 10},
  searchRow: {flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 18, borderWidth: 1, paddingHorizontal: 16, height: 52},
  searchInput: {flex: 1, height: 52, fontSize: 14},
  clearBtn: {padding: 6},
  filterBtn: {width: 52, height: 52, borderRadius: 18, alignItems: 'center', justifyContent: 'center'},
  chip: {paddingHorizontal: 16, paddingVertical: 8, borderRadius: 18, borderWidth: 1, marginRight: 8},
  chipText: {fontSize: 13, fontWeight: '700'},
  muted: {fontSize: 13, textAlign: 'center', padding: 12},
  errInline: {fontSize: 13, marginTop: 8},
  searchResult: {flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 10, marginTop: 8, borderWidth: 1},
  listPad: {paddingBottom: 16, paddingTop: 4},
});

import React, {useEffect, useState} from 'react';
import {FlatList, Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {Empty, Loader, Pokeball, PokemonCardFull, PokemonListCard} from '../components';
import {useFavStore} from '../store';
import {fetchPokemonCount} from '../utils/api';
import {usePokemonList} from '../utils/usePokemonList';
import {idFromUrl} from '../utils';
import {useColors} from '../theme/useColors';
import {RootStackParamList, TabParamList} from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Favorites'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function FavoritesScreen({navigation}: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const ready = useFavStore(s => s.ready);
  const favs = useFavStore(s => s.favs);
  const favList = Object.values(favs).sort((a, b) => a.id - b.id);
  const [tab, setTab] = useState<'fav' | 'all'>('fav');
  const [total, setTotal] = useState<number | null>(null);
  const all = usePokemonList();

  useEffect(() => { fetchPokemonCount().then(setTotal).catch(() => {}); }, []);

  if (!ready) return <Loader text="Loading collection..." />;

  const progress = total ? Math.round((favList.length / total) * 100) : 0;

  return (
    <View style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={{fontSize: 28, color: '#f7b500'}}>★</Text>
          <Text style={[styles.title, {color: colors.ink}]}>  My Collection</Text>
        </View>

        <View style={[styles.progressBox, {backgroundColor: colors.card, borderColor: colors.line}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Pokeball size={46} />
            <View style={{marginLeft: 10}}>
              <Text style={[styles.progressPct, {color: colors.ink}]}>{progress}%</Text>
              <Text style={{fontSize: 12, color: colors.mute}}>Collection Progress</Text>
            </View>
          </View>
          <Image
            source={{uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png'}}
            style={styles.pika}
          />
          <View style={styles.progressBottom}>
            <View style={[styles.progressTrack, {backgroundColor: colors.line}]}>
              <View style={[styles.progressFill, {width: `${Math.min(100, progress)}%`, backgroundColor: colors.acc}]} />
            </View>
            <Text style={{fontSize: 12, fontWeight: '700', color: colors.ink, marginLeft: 10}}>
              {favList.length} / {total ?? '...'}
            </Text>
          </View>
        </View>

        <View style={[styles.tabs, {borderBottomColor: colors.line}]}>
          <Pressable onPress={() => setTab('fav')} style={[styles.tab, tab === 'fav' && {borderBottomColor: colors.acc, borderBottomWidth: 3}]}>
            <Text style={{fontWeight: '700', color: tab === 'fav' ? colors.acc : colors.mute}}>Favourites</Text>
          </Pressable>
          <Pressable onPress={() => setTab('all')} style={[styles.tab, tab === 'all' && {borderBottomColor: colors.acc, borderBottomWidth: 3}]}>
            <Text style={{fontWeight: '700', color: tab === 'all' ? colors.acc : colors.mute}}>All Pokémon</Text>
          </Pressable>
        </View>
      </View>

      {tab === 'fav' ? (
        favList.length === 0 ? (
          <Empty text="No favourites yet. Open a Pokémon and tap ♥ to save it." />
        ) : (
          <FlatList
            data={favList}
            keyExtractor={p => String(p.id)}
            numColumns={2}
            contentContainerStyle={styles.listPad}
            columnWrapperStyle={{paddingHorizontal: 10}}
            renderItem={({item}) => (
              <PokemonCardFull id={item.id} name={item.name} types={item.types} image={item.image} onPress={() => navigation.navigate('Detail', {id: item.id, seed: item})} />
            )}
            ListFooterComponent={
              <View style={[styles.banner, {backgroundColor: '#f7b50022', borderColor: colors.line}]}>
                <View style={styles.trophy}><Text style={{color: '#14131a', fontSize: 18}}>🏆</Text></View>
                <View>
                  <Text style={{fontWeight: '800', color: colors.ink}}>Keep catching!</Text>
                  <Text style={{color: colors.mute, fontSize: 12}}>Complete your Pokédex.</Text>
                </View>
              </View>
            }
          />
        )
      ) : (
        <FlatList
          data={all.items}
          keyExtractor={it => it.name}
          numColumns={2}
          contentContainerStyle={styles.listPad}
          columnWrapperStyle={{paddingHorizontal: 10}}
          renderItem={({item}) => <PokemonListCard item={item} onPress={() => navigation.navigate('Detail', {id: idFromUrl(item.url)})} />}
          onEndReached={all.loadMore}
          onEndReachedThreshold={0.4}
          ListFooterComponent={all.loadingMore ? <Loader text="Loading more..." /> : <View />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  header: {paddingHorizontal: 16, paddingTop: 10},
  titleRow: {flexDirection: 'row', alignItems: 'center'},
  title: {fontSize: 28, fontWeight: '800'},
  progressBox: {marginTop: 16, borderRadius: 24, padding: 16, borderWidth: 1, minHeight: 120, overflow: 'visible'},
  progressPct: {fontSize: 34, fontWeight: '800', lineHeight: 38},
  pika: {position: 'absolute', right: 10, top: -24, width: 110, height: 110},
  progressBottom: {flexDirection: 'row', alignItems: 'center', marginTop: 14},
  progressTrack: {flex: 1, height: 10, borderRadius: 5},
  progressFill: {height: 10, borderRadius: 5},
  tabs: {flexDirection: 'row', marginTop: 12, borderBottomWidth: 1},
  tab: {flex: 1, alignItems: 'center', paddingVertical: 12},
  listPad: {paddingBottom: 16, paddingTop: 8},
  banner: {margin: 16, marginTop: 8, padding: 14, borderRadius: 20, borderWidth: 1, flexDirection: 'row', alignItems: 'center'},
  trophy: {width: 42, height: 42, borderRadius: 21, backgroundColor: '#f7b500', alignItems: 'center', justifyContent: 'center', marginRight: 12},
});

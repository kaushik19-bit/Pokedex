import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Image, Pressable, ScrollView, Share, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ErrorView, Loader, TypeBadge} from '../components';
import {useFavStore} from '../store';
import {fetchPokemon} from '../utils/api';
import {cap, padId, typeColor} from '../utils';
import {detailCache} from '../utils/pokemonCache';
import {useColors} from '../theme/useColors';
import {STAT_COLORS, STAT_LABELS} from '../constants';
import {Pokemon, RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;
const TABS = ['Overview', 'Stats', 'Abilities', 'Evolution'] as const;

export function DetailScreen({route, navigation}: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const {id, seed} = route.params;
  const [p, setP] = useState<Pokemon | null>(seed || detailCache[id] || null);
  const [loading, setLoading] = useState(!p);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]>('Overview');
  const scrollRef = useRef<ScrollView | null>(null);
  const statsY = useRef(0);
  const abY = useRef(0);
  const fav = useFavStore(s => !!s.favs[id]);
  const toggleFav = useFavStore(s => s.toggleFav);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const d = await fetchPokemon(id);
      detailCache[id] = d;
      setP(d);
    } catch {
      setError('Could not load Pokémon details. Check your connection.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { if (!p) load(); }, [p, load]);

  if (loading) return <View style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}><TopBar onBack={() => navigation.goBack()} /><Loader text="Loading details..." /></View>;
  if (error || !p) return <View style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}><TopBar onBack={() => navigation.goBack()} /><ErrorView message={error || 'Not found'} onRetry={load} /></View>;

  const c = typeColor(p.types[0] || 'normal');
  const onTab = (t: (typeof TABS)[number]) => {
    setTab(t);
    const y = t === 'Stats' ? statsY.current - 20 : t === 'Abilities' ? abY.current - 20 : t === 'Evolution' ? 9999 : 0;
    (scrollRef.current as any)?.scrollTo({y: Math.max(0, y), animated: true});
  };

  return (
    <ScrollView ref={scrollRef as any} style={[styles.screen, {backgroundColor: colors.bg}]} contentContainerStyle={{paddingBottom: 32}}>
      <View style={[styles.detailHero, {backgroundColor: c + '22', paddingTop: insets.top + 8}]}>
        <View style={[styles.heroGlow, {top: insets.top + 24}]} />
        <View style={styles.detailTopRow}>
          <Pressable onPress={() => navigation.goBack()} style={[styles.backBtn, {backgroundColor: colors.card}]}><Text style={[styles.backText, {color: colors.ink}]}>‹</Text></Pressable>
          <View style={{flexDirection: 'row'}}>
            <Pressable onPress={() => toggleFav(p)} style={[styles.favBtn, {backgroundColor: colors.card}]}>
              <Text style={[styles.favIcon, {color: fav ? colors.danger : colors.mute}]}>{fav ? '♥' : '♡'}</Text>
            </Pressable>
            <Pressable onPress={() => Share.share({message: `${cap(p.name)} ${padId(p.id)}`}).catch(() => {})} style={[styles.favBtn, {backgroundColor: colors.card, marginLeft: 8}]}>
              <Text style={[styles.favIcon, {color: colors.ink}]}>↗</Text>
            </Pressable>
          </View>
        </View>
        <Image source={{uri: p.image}} style={styles.detailArt} resizeMode="contain" />
      </View>
      <View style={styles.detailBody}>
        <Text style={[styles.detailId, {color: colors.mute}]}>{padId(p.id)}</Text>
        <Text style={[styles.detailName, {color: colors.ink}]}>{cap(p.name)}</Text>
        <View style={styles.badgeRow}>
          {p.types.map(t => <TypeBadge key={t} type={t} />)}
        </View>

        <View style={[styles.infoRow, {backgroundColor: colors.card, borderColor: colors.line}]}>
          <InfoBox label="Height" value={`${(p.height / 10).toFixed(1)} m`} />
          <View style={[styles.infoDivider, {backgroundColor: colors.line}]} />
          <InfoBox label="Weight" value={`${(p.weight / 10).toFixed(1)} kg`} />
        </View>

        <View style={[styles.tabs, {borderBottomColor: colors.line}]}>
          {TABS.map(t => (
            <Pressable key={t} onPress={() => onTab(t)} style={[styles.tab, tab === t && {borderBottomColor: colors.acc, borderBottomWidth: 3}]}>
              <Text style={{fontSize: 13, fontWeight: '700', color: tab === t ? colors.acc : colors.mute}}>{t}</Text>
            </Pressable>
          ))}
        </View>

        <View onLayout={e => { statsY.current = e.nativeEvent.layout.y; }}>
          <Text style={[styles.sectionTitle, {color: colors.ink}]}>Base Stats</Text>
          {p.stats.map((s, i) => (
            <View key={s.name} style={styles.statRow}>
              <Text style={[styles.statLabel, {color: colors.mute}]}>{STAT_LABELS[s.name] || s.name}</Text>
              <Text style={[styles.statVal, {color: colors.ink}]}>{s.value}</Text>
              <View style={[styles.statTrack, {backgroundColor: colors.line}]}>
                <View style={[styles.statFill, {width: `${Math.min(100, (s.value / 150) * 100)}%`, backgroundColor: STAT_COLORS[i % STAT_COLORS.length]}]} />
              </View>
            </View>
          ))}
        </View>

        <View onLayout={e => { abY.current = e.nativeEvent.layout.y; }}>
          <Text style={[styles.sectionTitle, {color: colors.ink}]}>Abilities</Text>
          <View style={styles.abilityRow}>
            {p.abilities.map(a => (
              <View key={a} style={[styles.abilityChip, {borderColor: c + '66', backgroundColor: c + '14'}]}>
                <Text style={[styles.abilityText, {color: colors.ink}]}>{cap(a.replace(/-/g, ' '))}</Text>
              </View>
            ))}
          </View>
        </View>

        {tab === 'Evolution' && <Text style={{color: colors.mute, marginTop: 8}}>Evolution data not loaded.</Text>}

      </View>
    </ScrollView>
  );
}

function TopBar({onBack}: {onBack: () => void}) {
  const colors = useColors();
  return (
    <View style={{paddingHorizontal: 16, paddingTop: 8}}>
      <Pressable onPress={onBack} style={[styles.backBtn, {backgroundColor: colors.card}]}><Text style={[styles.backText, {color: colors.ink}]}>‹</Text></Pressable>
    </View>
  );
}

function InfoBox({label, value}: {label: string; value: string}) {
  const colors = useColors();
  return (
    <View style={styles.infoBox}>
      <Text style={[styles.infoValue, {color: colors.ink}]}>{value}</Text>
      <Text style={[styles.infoLabel, {color: colors.mute}]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  detailHero: {paddingTop: 8, paddingBottom: 10, alignItems: 'center', borderBottomLeftRadius: 28, borderBottomRightRadius: 28, overflow: 'hidden'},
  heroGlow: {position: 'absolute', width: 250, height: 250, borderRadius: 125, backgroundColor: '#ffffff33', top: 40},
  detailTopRow: {flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingHorizontal: 16},
  backBtn: {width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center'},
  backText: {fontSize: 28, marginTop: -2},
  favBtn: {width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center'},
  favIcon: {fontSize: 22},
  detailArt: {width: 220, height: 220, marginTop: 4},
  detailBody: {paddingHorizontal: 20, paddingTop: 10},
  detailId: {fontSize: 14, fontWeight: '700'},
  detailName: {fontSize: 34, fontWeight: '800', marginVertical: 4},
  badgeRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: 4},
  infoRow: {flexDirection: 'row', borderRadius: 18, paddingVertical: 14, marginTop: 16, borderWidth: 1},
  infoBox: {flex: 1, alignItems: 'center'},
  infoDivider: {width: 1},
  infoValue: {fontSize: 17, fontWeight: '800'},
  infoLabel: {fontSize: 12, marginTop: 4},
  tabs: {flexDirection: 'row', marginTop: 18, borderBottomWidth: 1},
  tab: {flex: 1, alignItems: 'center', paddingVertical: 12},
  sectionTitle: {fontSize: 17, fontWeight: '800', marginTop: 20, marginBottom: 10},
  statRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 10},
  statLabel: {width: 64, fontSize: 13, fontWeight: '600'},
  statVal: {width: 34, fontSize: 13, fontWeight: '800', textAlign: 'right', marginRight: 10},
  statTrack: {flex: 1, height: 8, borderRadius: 4},
  statFill: {height: 8, borderRadius: 4},
  abilityRow: {flexDirection: 'row', flexWrap: 'wrap'},
  abilityChip: {paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, borderWidth: 1, marginRight: 8, marginBottom: 8},
  abilityText: {fontSize: 13, fontWeight: '700'},
});

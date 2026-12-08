import React, {useEffect, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useColors} from '../theme/useColors';
import {SearchIcon} from '../components';
import {useFilterStore} from '../store';
import {fetchTypes} from '../utils/api';
import {cap, typeColor} from '../utils';
import {RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Filter'>;

export function FilterScreen({navigation}: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const store = useFilterStore();
  const [q, setQ] = useState(store.q);
  const [types, setTypes] = useState<string[]>(store.types);
  const [gen, setGen] = useState<number | 'all'>(store.gen);
  const [allTypes, setAllTypes] = useState<string[]>([]);

  useEffect(() => { fetchTypes().then(setAllTypes).catch(() => {}); }, []);

  const toggle = (t: string) => setTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  const apply = () => { store.setQ(q); store.setTypes(types); store.setGen(gen); navigation.goBack(); };
  const clear = () => { setQ(''); setTypes([]); setGen('all'); };

  return (
    <View style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}>
      <ScrollView contentContainerStyle={{padding: 16, paddingBottom: 120}}>
        <View style={styles.row}>
          <Text style={[styles.title, {color: colors.ink}]}>Filter Pokémon</Text>
          <Pressable onPress={() => navigation.goBack()} style={[styles.closeBtn, {backgroundColor: colors.card, borderColor: colors.line}]}>
            <Text style={{color: colors.ink, fontSize: 18}}>✕</Text>
          </Pressable>
        </View>

        <View style={[styles.searchRow, {backgroundColor: colors.card, borderColor: colors.line}]}>
          <View style={{marginRight: 10}}><SearchIcon color={colors.mute} size={22} /></View>
          <TextInput
            style={[styles.searchInput, {color: colors.ink}]}
            placeholder="Search by name or ID..."
            placeholderTextColor={colors.mute}
            value={q}
            onChangeText={setQ}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={[styles.row, {marginTop: 16}]}>
          <Text style={[styles.section, {color: colors.ink}]}>Type</Text>
          <Pressable onPress={clear}><Text style={{color: colors.acc, fontWeight: '700'}}>Clear All</Text></Pressable>
        </View>

        <View style={styles.typeGrid}>
          {allTypes.map(t => {
            const on = types.includes(t);
            const c = typeColor(t);
            return (
              <Pressable key={t} onPress={() => toggle(t)} style={[styles.typeBtn, {backgroundColor: on ? colors.acc : colors.card, borderColor: on ? colors.acc : colors.line}]}>
                <View style={[styles.typeDot, {backgroundColor: c}]} />
                <Text style={[styles.typeText, {color: on ? '#fff' : colors.ink}]}>{cap(t)}</Text>
                {on ? <Text style={{color: '#fff', marginLeft: 6}}>✓</Text> : null}
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.section, {color: colors.ink, marginTop: 20}]}>Generation</Text>
        <View style={{flexDirection: 'row', marginTop: 10}}>
          <Pressable onPress={() => setGen('all')} style={[styles.genBtn, styles.genAll, {backgroundColor: gen === 'all' ? colors.acc : colors.card, borderColor: colors.line}]}>
            <Text style={{color: gen === 'all' ? '#fff' : colors.ink, fontWeight: '800'}}>All</Text>
          </Pressable>
          {[1,2,3,4,5].map(g => (
            <Pressable key={g} onPress={() => setGen(g)} style={[styles.genBtn, {backgroundColor: gen === g ? colors.acc : colors.card, borderColor: colors.line}]}>
              <Text style={{color: gen === g ? '#fff' : colors.ink, fontWeight: '800'}}>{g}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Pressable style={[styles.apply, {backgroundColor: colors.acc}]} onPress={apply}>
        <Text style={styles.applyText}>Apply Filter</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  title: {fontSize: 28, fontWeight: '800'},
  closeBtn: {width: 40, height: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center'},
  searchRow: {flexDirection: 'row', alignItems: 'center', marginTop: 16, borderRadius: 18, borderWidth: 1, paddingHorizontal: 16, height: 52},
  searchInput: {flex: 1, height: 52, fontSize: 14},
  section: {fontSize: 20, fontWeight: '800'},
  typeGrid: {flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, justifyContent: 'space-between'},
  typeBtn: {width: '31%', height: 44, borderRadius: 22, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, marginBottom: 10},
  typeDot: {width: 18, height: 18, borderRadius: 9, marginRight: 8},
  typeText: {fontSize: 13, fontWeight: '700', flexShrink: 1},
  genBtn: {width: 44, height: 44, borderRadius: 22, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: 10},
  genAll: {width: 64},
  apply: {position: 'absolute', left: 20, right: 20, bottom: 28, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center'},
  applyText: {color: '#fff', fontSize: 18, fontWeight: '800'},
});

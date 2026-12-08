import React from 'react';
import {StyleSheet, View} from 'react-native';

type P = {color?: string; size?: number};

export function HomeIcon({color = '#7b819a', size = 24}: P) {
  const s = size;
  return (
    <View style={{width: s, height: s, alignItems: 'center', justifyContent: 'flex-end'}}>
      <View style={{position: 'absolute', top: s * 0.12, width: s * 0.58, height: s * 0.58, borderLeftWidth: 2, borderTopWidth: 2, borderColor: color, transform: [{rotate: '45deg'}]}} />
      <View style={{width: s * 0.68, height: s * 0.48, borderWidth: 2, borderTopWidth: 0, borderColor: color, borderBottomLeftRadius: 3, borderBottomRightRadius: 3}} />
      <View style={{position: 'absolute', bottom: 0, width: s * 0.22, height: s * 0.26, borderWidth: 2, borderBottomWidth: 0, borderColor: color, borderTopLeftRadius: 2, borderTopRightRadius: 2}} />
    </View>
  );
}

export function GridIcon({color = '#7b819a', size = 24}: P) {
  const box = size * 0.34;
  const gap = size * 0.1;
  const r = 3;
  return (
    <View style={{width: size, height: size, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignContent: 'space-between', padding: size * 0.11}}>
      {[0, 1, 2, 3].map(i => <View key={i} style={{width: box, height: box, borderRadius: r, borderWidth: 2, borderColor: color}} />)}
    </View>
  );
}

export function MenuIcon({color = '#7b819a', size = 24}: P) {
  const w = size * 0.72;
  return (
    <View style={{width: size, height: size, justifyContent: 'center', alignItems: 'center', gap: size * 0.18}}>
      {[0, 1, 2].map(i => <View key={i} style={{width: w, height: 2, borderRadius: 1, backgroundColor: color}} />)}
    </View>
  );
}

export function FilterIcon({color = '#fff', size = 22}: P) {
  const s = size;
  return (
    <View style={{width: s, height: s, alignItems: 'center'}}>
      <View style={{width: s, height: 2, borderRadius: 1, backgroundColor: color, marginTop: s * 0.1}} />
      <View style={{width: 0, height: 0, borderLeftWidth: s * 0.32, borderRightWidth: s * 0.32, borderTopWidth: s * 0.36, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: color}} />
      <View style={{width: s * 0.18, height: s * 0.34, backgroundColor: color, borderBottomLeftRadius: 2, borderBottomRightRadius: 2}} />
    </View>
  );
}

export function GearIcon({color = '#1a1d2e', size = 24}: P) {
  const s = size;
  const dot = s * 0.26;
  const spoke = s * 0.14;
  return (
    <View style={{width: s, height: s, alignItems: 'center', justifyContent: 'center'}}>
      <View style={{position: 'absolute', width: s * 0.62, height: s * 0.62, borderRadius: s * 0.31, borderWidth: 2, borderColor: color}} />
      <View style={{width: dot, height: dot, borderRadius: dot / 2, borderWidth: 2, borderColor: color}} />
      {[[0, -1], [0, 1], [-1, 0], [1, 0]].map(([x, y], i) => (
        <View key={i} style={{position: 'absolute', width: i < 2 ? 2 : spoke, height: i < 2 ? spoke : 2, backgroundColor: color, transform: [{translateX: x * (s * 0.38)}, {translateY: y * (s * 0.38)}]}} />
      ))}
      {[[ -1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => (
        <View key={i} style={{position: 'absolute', width: 2, height: spoke * 0.9, backgroundColor: color, transform: [{translateX: x * (s * 0.28)}, {translateY: y * (s * 0.28)}, {rotate: `${x * y * 45}deg`}]}} />
      ))}
    </View>
  );
}

export function SearchIcon({color = '#7b819a', size = 22}: P) {
  const s = size;
  return (
    <View style={{width: s, height: s}}>
      <View style={{width: s * 0.68, height: s * 0.68, borderRadius: s * 0.34, borderWidth: 2, borderColor: color}} />
      <View style={{position: 'absolute', right: s * 0.08, bottom: s * 0.08, width: 2, height: s * 0.28, backgroundColor: color, transform: [{rotate: '-45deg'}]}} />
    </View>
  );
}

export function HeartIcon({color = '#ff4d6a', size = 22, filled = true}: P & {filled?: boolean}) {
  // simple heart approximation
  const s = size;
  return (
    <View style={{width: s, height: s, alignItems: 'center', justifyContent: 'center'}}>
      <View style={{width: s * 0.42, height: s * 0.42, borderRadius: s * 0.21, backgroundColor: filled ? color : 'transparent', borderWidth: filled ? 0 : 2, borderColor: color, position: 'absolute', left: s * 0.12, top: s * 0.2}} />
      <View style={{width: s * 0.42, height: s * 0.42, borderRadius: s * 0.21, backgroundColor: filled ? color : 'transparent', borderWidth: filled ? 0 : 2, borderColor: color, position: 'absolute', right: s * 0.12, top: s * 0.2}} />
      <View style={{width: s * 0.48, height: s * 0.48, backgroundColor: filled ? color : 'transparent', borderWidth: filled ? 0 : 2, borderColor: color, position: 'absolute', bottom: s * 0.18, transform: [{rotate: '45deg'}]}} />
    </View>
  );
}

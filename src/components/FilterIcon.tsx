import React from 'react';
import {View} from 'react-native';

export function FilterIcon({color = '#fff', size = 20}: {color?: string; size?: number}) {
  const knobs = [size * 0.32, size * 0.62, size * 0.22];
  return (
    <View style={{width: size, height: size, justifyContent: 'space-between', paddingVertical: 3}}>
      {knobs.map((left, i) => (
        <View key={i} style={{height: 2, borderRadius: 1, backgroundColor: color}}>
          <View style={{position: 'absolute', left, top: -2, width: 6, height: 6, borderRadius: 3, backgroundColor: color}} />
        </View>
      ))}
    </View>
  );
}

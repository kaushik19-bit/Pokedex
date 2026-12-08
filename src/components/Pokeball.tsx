import React from 'react';
import {View} from 'react-native';

export function Pokeball({size = 40}: {size?: number}) {
  const center = size * 0.36;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 3,
        borderColor: '#14131a',
        overflow: 'hidden',
        backgroundColor: '#fff',
      }}>
      <View style={{flex: 1, backgroundColor: '#ee3b45'}} />
      <View style={{height: 3, backgroundColor: '#14131a'}} />
      <View style={{flex: 1, backgroundColor: '#fff'}} />
      <View
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: center,
          height: center,
          marginLeft: -center / 2,
          marginTop: -center / 2,
          borderRadius: center / 2,
          backgroundColor: '#fff',
          borderWidth: 3,
          borderColor: '#14131a',
        }}
      />
    </View>
  );
}

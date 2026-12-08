import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useColors} from '../theme/useColors';

export function MoreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, {backgroundColor: colors.bg, paddingTop: insets.top}]}>
      <View style={styles.body}>
        <Text style={[styles.title, {color: colors.ink}]}>More</Text>
        <Text style={[styles.text, {color: colors.mute}]}>Coming soon</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  body: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24},
  title: {fontSize: 28, fontWeight: '800', marginBottom: 8},
  text: {fontSize: 16, fontWeight: '600'},
});

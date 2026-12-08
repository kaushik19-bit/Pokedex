import React from 'react';
import {ActivityIndicator, Pressable, StyleSheet, Text, View} from 'react-native';
import {useColors} from '../theme/useColors';

export function Loader({text}: {text?: string}) {
  const colors = useColors();
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.acc} />
      {text ? <Text style={[styles.muted, {color: colors.mute}]}>{text}</Text> : null}
    </View>
  );
}

export function ErrorView({message, onRetry}: {message: string; onRetry?: () => void}) {
  const colors = useColors();
  return (
    <View style={styles.center}>
      <Text style={[styles.errorText, {color: colors.danger}]}>{message}</Text>
      {onRetry ? (
        <Pressable style={[styles.retryBtn, {backgroundColor: colors.acc}]} onPress={onRetry}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Empty({text}: {text: string}) {
  const colors = useColors();
  return (
    <View style={styles.center}>
      <Text style={[styles.muted, {color: colors.mute}]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {alignItems: 'center', justifyContent: 'center', padding: 32},
  muted: {fontSize: 14, marginTop: 8, textAlign: 'center'},
  errorText: {fontSize: 14, textAlign: 'center', marginBottom: 10},
  retryBtn: {paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20},
  retryText: {color: '#fff', fontWeight: '700'},
});

import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';

export function LoadingBlock({ text = 'Cargando...' }: { text?: string }) {
  return <View style={styles.box}><ActivityIndicator color={colors.primary} /><Text style={styles.text}>{text}</Text></View>;
}
export function ErrorBlock({ text = 'Ocurrió un error.', onRetry }: { text?: string; onRetry?: () => void }) {
  return <View style={styles.box}><Text style={styles.text}>{text}</Text>{onRetry ? <Pressable onPress={onRetry} style={styles.retry}><Text style={styles.retryText}>Reintentar</Text></Pressable> : null}</View>;
}
export function EmptyBlock({ text }: { text: string }) {
  return <View style={styles.box}><Text style={styles.text}>{text}</Text></View>;
}
const styles = StyleSheet.create({
  box: { padding: 20, borderRadius: 16, borderWidth: 1, borderColor: colors.surfaceBorder, backgroundColor: colors.surface, alignItems: 'center', gap: 8 },
  text: { color: colors.text, textAlign: 'center' },
  retry: { backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  retryText: { color: colors.white, fontWeight: '700' },
});

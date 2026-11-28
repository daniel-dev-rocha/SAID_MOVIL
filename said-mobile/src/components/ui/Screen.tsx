import React from 'react';
import { RefreshControlProps, SafeAreaView, ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';

type Props = { children: React.ReactNode; scroll?: boolean; style?: ViewStyle; refreshControl?: React.ReactElement<RefreshControlProps> };

export function Screen({ children, scroll = true, style, refreshControl }: Props) {
  if (scroll) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={[styles.content, style]} refreshControl={refreshControl}>{children}</ScrollView>
      </SafeAreaView>
    );
  }
  return <SafeAreaView style={styles.safe}><View style={[styles.content, style]}>{children}</View></SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBottom },
  content: { padding: 16, paddingBottom: 32, gap: 12 },
});

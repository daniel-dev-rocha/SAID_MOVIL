import React from 'react';
import { StyleSheet, Text, TextInput, View, TextInputProps } from 'react-native';
import { colors } from '../../theme/colors';

type Props = TextInputProps & { label?: string };

export function AppInput({ label, style, ...props }: Props) {
  return (
    <View style={{ gap: 6 }}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.inputPlaceholder}
        style={[styles.input, style]}
        {...props}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  label: { color: colors.text, fontWeight: '600' },
  input: { backgroundColor: colors.inputBg, color: colors.textOnLight, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, minHeight: 48 },
});

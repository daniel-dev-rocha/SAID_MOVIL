import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({ visible, title, message, confirmText = 'Confirmar', cancelText = 'Cancelar', destructive, onConfirm, onCancel }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.row}>
            <Pressable onPress={onCancel} style={[styles.btn, styles.cancel]}><Text style={styles.btnText}>{cancelText}</Text></Pressable>
            <Pressable onPress={onConfirm} style={[styles.btn, destructive ? styles.danger : styles.primary]}><Text style={styles.btnText}>{confirmText}</Text></Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'center', padding: 24 },
  card: { backgroundColor: colors.surface, borderColor: colors.surfaceBorder, borderWidth: 1, borderRadius: 16, padding: 20, gap: 12 },
  title: { color: colors.text, fontSize: 20, fontWeight: '800' },
  message: { color: colors.textMuted, fontSize: 14 },
  row: { flexDirection: 'row', gap: 10, marginTop: 8 },
  btn: { flex: 1, minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cancel: { borderWidth: 1, borderColor: colors.surfaceBorder },
  primary: { backgroundColor: colors.primary },
  danger: { backgroundColor: colors.danger },
  btnText: { color: colors.text, fontWeight: '700' },
});

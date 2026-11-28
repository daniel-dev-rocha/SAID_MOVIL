import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { estadoLabel, isOverdue, priorityLabel } from '../../utils/format';

export function PriorityBadge({ prioridad }: { prioridad: 'alta' | 'media' | 'baja' }) {
  return <View style={[styles.badge, { backgroundColor: colors.priority[prioridad] }]}><Text style={styles.text}>{priorityLabel(prioridad)}</Text></View>;
}

export function StatusBadge({ estado, fechaVencimiento }: { estado: 'pendiente' | 'en_proceso' | 'terminada'; fechaVencimiento?: string | null }) {
  const overdue = isOverdue(fechaVencimiento, estado);
  const bg = overdue ? colors.danger : estado === 'terminada' ? colors.success : estado === 'en_proceso' ? colors.primarySoft : colors.warning;
  const label = overdue ? 'Vencida' : estadoLabel(estado);
  return <View style={[styles.badge, { backgroundColor: bg }]}><Text style={styles.text}>{label}</Text></View>;
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, alignSelf: 'flex-start' },
  text: { color: '#fff', fontSize: 11, fontWeight: '800' },
});

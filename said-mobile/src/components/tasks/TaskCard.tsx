import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { Tarea } from '../../types/models';
import { formatDate, isOverdue } from '../../utils/format';
import { PriorityBadge, StatusBadge } from './TaskBadges';

export function TaskCard({ task, onPress, onToggle }: { task: Tarea; onPress?: () => void; onToggle?: () => void }) {
  const overdue = isOverdue(task.fecha_vencimiento, task.estado);
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={{ flex: 1, gap: 6 }}>
        <View style={styles.row}><PriorityBadge prioridad={task.prioridad} /><StatusBadge estado={task.estado} fechaVencimiento={task.fecha_vencimiento} /></View>
        <Text style={styles.cat}>{task.categoria ?? 'Sin categoría'}</Text>
        <Text style={[styles.title, task.estado === 'terminada' && styles.done]}>{task.titulo}</Text>
        <Text style={[styles.date, overdue && { color: colors.danger }]}>Vence: {formatDate(task.fecha_vencimiento)}</Text>
      </View>
      {onToggle ? (
        <Pressable onPress={onToggle} accessibilityLabel={task.estado === 'terminada' ? 'Marcar como pendiente' : 'Marcar como completada'} style={[styles.circle, task.estado === 'terminada' && styles.circleDone]}>
          <Text style={{ color: colors.white, fontWeight: '800' }}>{task.estado === 'terminada' ? '✓' : ''}</Text>
        </Pressable>
      ) : null}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: 12, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: colors.surfaceBorder, backgroundColor: colors.surface },
  row: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  cat: { color: colors.text, fontWeight: '800', fontSize: 16 },
  title: { color: colors.text, fontSize: 14 },
  done: { textDecorationLine: 'line-through', color: colors.textMuted },
  date: { color: colors.textMuted, fontSize: 12 },
  circle: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  circleDone: { backgroundColor: colors.success, borderColor: colors.success },
});

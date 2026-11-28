import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Screen } from '../../components/ui/Screen';
import { AppButton } from '../../components/ui/AppButton';
import { AppInput } from '../../components/ui/AppInput';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { LoadingBlock, ErrorBlock, EmptyBlock } from '../../components/ui/StateBlock';
import { PriorityBadge, StatusBadge } from '../../components/tasks/TaskBadges';
import { taskService } from '../../services/taskService';
import { NotaTarea, Tarea } from '../../types/models';
import { colors } from '../../theme/colors';
import { formatDateTime } from '../../utils/format';

export function TaskDetailScreen({ route, navigation }: any) {
  const { id } = route.params;
  const [task, setTask] = useState<Tarea | null>(null);
  const [notes, setNotes] = useState<NotaTarea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [savingNote, setSavingNote] = useState(false);

  const load = async () => {
    setError(null);
    try {
      const [t, n] = await Promise.all([taskService.getById(id), taskService.taskNotes(id)]);
      setTask(t); setNotes(n);
    } catch (e: any) {
      const status = e?.response?.status;
      setError(status === 404 ? 'Esta tarea ya no existe.' : e?.response?.data?.detail ?? e?.message ?? 'Error cargando tarea');
    } finally { setLoading(false); }
  };

  useFocusEffect(useCallback(() => { load(); }, [id]));

  const toggleStatus = async () => {
    if (!task) return;
    const next = task.estado === 'terminada' ? 'pendiente' : 'terminada';
    const prev = task;
    setTask({ ...task, estado: next });
    try { const updated = await taskService.changeStatus(task.id_tarea, next, next === 'terminada' ? 'Completada desde la app móvil' : 'Reabierta desde la app móvil'); setTask(updated); }
    catch (e: any) { setTask(prev); Alert.alert('No se pudo actualizar', e?.response?.data?.detail ?? 'Intenta de nuevo.'); }
  };

  const remove = async () => {
    try {
      await taskService.remove(id);
      setConfirmDelete(false);
      Alert.alert('Tarea eliminada', 'La tarea se eliminó correctamente.');
      navigation.goBack();
    } catch (e: any) {
      setConfirmDelete(false);
      Alert.alert('No se pudo eliminar', e?.response?.data?.detail ?? 'Intenta de nuevo.');
    }
  };

  const addNote = async () => {
    const text = noteText.trim();
    if (!text) return;
    if (text.length > 500) return Alert.alert('Nota muy larga', 'Máximo 500 caracteres.');
    setSavingNote(true);
    try {
      const created = await taskService.addTaskNote(id, text);
      setNotes((prev) => [created, ...prev]);
      setNoteText('');
    } catch (e: any) { Alert.alert('No se pudo agregar la nota', e?.response?.data?.detail ?? 'Intenta de nuevo.'); }
    finally { setSavingNote(false); }
  };

  if (loading) return <Screen><LoadingBlock /></Screen>;
  if (error || !task) return <Screen><ErrorBlock text={error ?? 'No encontrada'} onRetry={load} /></Screen>;

  return (
    <Screen>
      <View style={styles.card}>
        <View style={styles.badges}><PriorityBadge prioridad={task.prioridad} /><StatusBadge estado={task.estado} fechaVencimiento={task.fecha_vencimiento} /></View>
        <Text style={styles.title}>{task.titulo}</Text>
        <Text style={styles.muted}>{task.categoria ?? 'Sin categoría'}</Text>
        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.body}>{task.descripcion?.trim() ? task.descripcion : 'Sin descripción.'}</Text>
        <Text style={styles.label}>Fecha de vencimiento</Text>
        <Text style={styles.body}>{formatDateTime(task.fecha_vencimiento)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Notas</Text>
        {notes.length ? notes.map((n) => <View key={n.id_nota} style={styles.note}><Text style={styles.body}>{n.nota}</Text></View>) : <EmptyBlock text="Aún no hay notas para esta tarea." />}
        <AppInput label="Nueva nota" value={noteText} onChangeText={setNoteText} placeholder="Escribe una nota..." />
        <AppButton title={savingNote ? 'Agregando...' : 'Agregar nota'} onPress={addNote} loading={savingNote} disabled={savingNote} />
      </View>

      <AppButton title={task.estado === 'terminada' ? 'Marcar pendiente' : 'Marcar completada'} onPress={toggleStatus} />
      <AppButton title="Editar tarea" variant="ghost" onPress={() => navigation.navigate('TaskForm', { id: task.id_tarea })} />
      <AppButton title="Eliminar" variant="ghost" onPress={() => setConfirmDelete(true)} />

      <ConfirmDialog visible={confirmDelete} title="Eliminar tarea" message="¿Eliminar esta tarea? Esta acción no se puede deshacer." confirmText="Eliminar" destructive onConfirm={remove} onCancel={() => setConfirmDelete(false)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderColor: colors.surfaceBorder, borderWidth: 1, borderRadius: 16, padding: 16, gap: 8 },
  badges: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  muted: { color: colors.textMuted },
  label: { color: colors.textMuted, fontWeight: '700', marginTop: 4 },
  body: { color: colors.text },
  section: { color: colors.text, fontSize: 20, fontWeight: '800' },
  note: { padding: 12, borderRadius: 12, backgroundColor: '#12127A', borderWidth: 1, borderColor: colors.surfaceBorder },
});

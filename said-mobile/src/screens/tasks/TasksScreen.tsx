import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Screen } from '../../components/ui/Screen';
import { AppInput } from '../../components/ui/AppInput';
import { LoadingBlock, ErrorBlock, EmptyBlock } from '../../components/ui/StateBlock';
import { TaskCard } from '../../components/tasks/TaskCard';
import { taskService } from '../../services/taskService';
import { EstadoTarea, Tarea } from '../../types/models';
import { colors } from '../../theme/colors';

const FILTERS: { label: string; value?: EstadoTarea }[] = [
  { label: 'Todas' }, { label: 'Pendientes', value: 'pendiente' }, { label: 'En progreso', value: 'en_proceso' }, { label: 'Completadas', value: 'terminada' },
];

export function TasksScreen({ navigation }: any) {
  const [tasks, setTasks] = useState<Tarea[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<EstadoTarea | undefined>();

  const load = async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try { setTasks(await taskService.list()); }
    catch (e: any) { setError(e?.response?.data?.detail ?? e?.message ?? 'No se pudieron cargar las tareas.'); }
    finally { setLoading(false); setRefreshing(false); }
  };

  useFocusEffect(useCallback(() => { load(true); }, []));

  const filtered = useMemo(() => tasks.filter((t) => (!filter || t.estado === filter) && (!search || t.titulo.toLowerCase().includes(search.toLowerCase()) || (t.categoria ?? '').toLowerCase().includes(search.toLowerCase()))), [tasks, filter, search]);

  const toggle = async (task: Tarea) => {
    const prev = tasks;
    const next: EstadoTarea = task.estado === 'terminada' ? 'pendiente' : 'terminada';
    setTasks((list) => list.map((t) => t.id_tarea === task.id_tarea ? { ...t, estado: next } : t));
    try { await taskService.changeStatus(task.id_tarea, next, next === 'terminada' ? 'Completada desde la app móvil' : 'Reabierta desde la app móvil'); }
    catch { setTasks(prev); }
  };

  return (
    <Screen refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(true); }} tintColor={colors.primary} />}>
      <Pressable style={styles.add} onPress={() => navigation.navigate('TaskForm')}><Text style={styles.addText}>+ Nueva tarea</Text></Pressable>
      <AppInput placeholder="Buscar tarea" value={search} onChangeText={setSearch} />
      <View style={styles.chips}>{FILTERS.map((f) => (
        <Pressable key={f.label} onPress={() => setFilter(f.value)} style={[styles.chip, filter === f.value && styles.chipActive]}><Text style={styles.chipText}>{f.label}</Text></Pressable>
      ))}</View>
      {loading ? <LoadingBlock /> : error ? <ErrorBlock text={error} onRetry={() => load()} /> : filtered.length ? filtered.map((t) => (
        <TaskCard key={t.id_tarea} task={t} onPress={() => navigation.navigate('TaskDetail', { id: t.id_tarea })} onToggle={() => toggle(t)} />
      )) : <EmptyBlock text={search || filter ? 'No hay tareas que coincidan con estos filtros.' : 'Aún no tienes tareas. Toca + Nueva tarea para crear la primera.'} />}
    </Screen>
  );
}
const styles = StyleSheet.create({
  add: { backgroundColor: colors.primary, padding: 14, borderRadius: 12, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: '800' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: '#1A1A88', borderColor: colors.surfaceBorder, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  chipActive: { backgroundColor: colors.primary },
  chipText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});

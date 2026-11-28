import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { LoadingBlock, ErrorBlock, EmptyBlock } from '../../components/ui/StateBlock';
import { TaskCard } from '../../components/tasks/TaskCard';
import { taskService } from '../../services/taskService';
import { Tarea } from '../../types/models';
import { colors } from '../../theme/colors';

export function CalendarScreen({ navigation }: any) {
  const now = new Date();
  const [anio] = useState(now.getFullYear());
  const [mes] = useState(now.getMonth() + 1);
  const [tasks, setTasks] = useState<Tarea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => { setError(null); try { setTasks(await taskService.calendar(anio, mes)); } catch (e: any) { setError(e?.message ?? 'No se pudo cargar calendario.'); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  return (
    <Screen>
      <Text style={{ color: colors.text, fontSize: 28, fontWeight: '800' }}>Calendario</Text>
      <Text style={{ color: colors.textMuted }}>Vista inicial simplificada del mes actual. Se puede ampliar con cuadrícula completa en el siguiente bloque.</Text>
      {loading ? <LoadingBlock /> : error ? <ErrorBlock text={error} onRetry={load} /> : tasks.length ? tasks.map((t) => <TaskCard key={t.id_tarea} task={t} onPress={() => navigation.navigate('TaskDetail', { id: t.id_tarea })} />) : <EmptyBlock text="No hay tareas en este mes." />}
    </Screen>
  );
}

import React, { useCallback, useState } from 'react';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Screen } from '../../components/ui/Screen';
import { LoadingBlock, ErrorBlock, EmptyBlock } from '../../components/ui/StateBlock';
import { TaskCard } from '../../components/tasks/TaskCard';
import { taskService } from '../../services/taskService';
import { ResumenDashboard, Tarea } from '../../types/models';
import { colors } from '../../theme/colors';

export function HomeScreen({ navigation }: any) {
  const [resumen, setResumen] = useState<ResumenDashboard | null>(null);
  const [pendientes, setPendientes] = useState<Tarea[]>([]);
  const [proximas, setProximas] = useState<Tarea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setError(null);
    try {
      const [r, p, px] = await Promise.all([taskService.dashboard(), taskService.list({ estado: 'pendiente' }), taskService.upcoming(3)]);
      setResumen(r); setPendientes(p.slice(0, 3)); setProximas(px.slice(0, 3));
    } catch (e: any) { setError(e?.message ?? 'No se pudo cargar el inicio.'); }
    finally { setLoading(false); }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  if (loading) return <Screen><LoadingBlock /></Screen>;
  if (error) return <Screen><ErrorBlock text={error} onRetry={load} /></Screen>;

  const Stat = ({ label, value, accent }: any) => (
    <View style={[styles.stat, accent && styles.statAccent]}><Text style={styles.statValue}>{value}</Text><Text style={styles.statLabel}>{label}</Text></View>
  );

  return (
    <Screen>
      <Text style={styles.title}>SAID</Text>
      <Text style={styles.subtitle}>Sistema de Aprendizaje Interactivo Digital</Text>
      <View style={styles.grid}>
        <Stat label="Pendientes" value={resumen?.pendientes ?? 0} />
        <Stat label="En Proceso" value={resumen?.en_proceso ?? 0} />
        <Stat label="Vence en 3 días" value={resumen?.proximas_3_dias ?? 0} />
        <Stat label="Tareas terminadas" value={resumen?.terminadas ?? 0} accent />
      </View>

      <Text style={styles.section}>Tareas Pendientes</Text>
      {pendientes.length ? pendientes.map((t) => <TaskCard key={t.id_tarea} task={t} onPress={() => navigation.navigate('TaskDetail', { id: t.id_tarea })} />) : <EmptyBlock text="No tienes tareas pendientes." />}

      <Text style={styles.section}>Próximas a Vencer</Text>
      {proximas.length ? proximas.map((t) => <TaskCard key={t.id_tarea} task={t} onPress={() => navigation.navigate('TaskDetail', { id: t.id_tarea })} />) : <EmptyBlock text="No hay tareas próximas a vencer." />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 34, fontWeight: '800' },
  subtitle: { color: colors.textMuted, marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: { width: '48%', backgroundColor: colors.surface, borderColor: colors.surfaceBorder, borderWidth: 1, borderRadius: 16, padding: 14 },
  statAccent: { backgroundColor: '#3A4FD8' },
  statValue: { color: colors.text, fontSize: 30, fontWeight: '800' },
  statLabel: { color: colors.text, marginTop: 4 },
  section: { color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 8 },
});
